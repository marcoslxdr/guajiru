"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* Monitoramento AtriaHub (rotina de clientes do Marcos): visita + clique de
   contato/WhatsApp no projeto PostHog compartilhado, filtrável por `cliente`.
   Sem dependência nova, sem autocapture e sem gravação de sessão.
   O token phc_ é público (vai no snippet do site), não é segredo. */

const TOKEN =
  process.env.NEXT_PUBLIC_POSTHOG_MONITORING_TOKEN ??
  "phc_vkHtXubRkPxdnFxCHv3uihmYGowNpJ3VxHp5MPYxXDxT";
const HOST = "https://us.i.posthog.com";

function distinctId(): string {
  try {
    const key = "atriahub_monitoring_id";
    let id = window.localStorage.getItem(key);
    if (!id) {
      id = crypto.randomUUID();
      window.localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "anonimo";
  }
}

function capture(event: string, properties: Record<string, unknown> = {}) {
  if (!TOKEN) return;
  const body = JSON.stringify({
    api_key: TOKEN,
    event,
    properties: {
      distinct_id: distinctId(),
      cliente: "guajiru",
      site: "clubeguajiru.com.br",
      ambiente:
        window.location.hostname === "clubeguajiru.com.br" ||
        window.location.hostname === "guajiru.vercel.app"
          ? "producao"
          : "local",
      $host: window.location.host,
      $pathname: window.location.pathname,
      $current_url: window.location.href.split("?")[0],
      $referrer: document.referrer || undefined,
      ...properties,
    },
  });
  try {
    if (!navigator.sendBeacon?.(`${HOST}/capture/`, new Blob([body], { type: "application/json" }))) {
      void fetch(`${HOST}/capture/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => undefined);
    }
  } catch {
    /* monitoramento nunca quebra o site */
  }
}

export function PostHogAnalytics() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    capture("$pageview", { pagina: pathname });
    if (first.current) {
      first.current = false;
      capture("visita", { pagina: pathname });
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;
      const href = el instanceof HTMLAnchorElement ? el.href : "";
      const texto = (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);

      let canal: string | null = null;
      if (/wa\.me\/|api\.whatsapp\.com|chat\.whatsapp\.com/.test(href)) canal = "whatsapp";
      else if (href.startsWith("tel:")) canal = "telefone";
      else if (href.startsWith("mailto:")) canal = "email";
      else if (href.includes("/contato")) canal = "contato";
      if (!canal) return;

      capture(canal === "whatsapp" ? "whatsapp_click" : "contato_click", {
        canal,
        texto,
        destino: href ? href.split("?")[0] : undefined,
        pagina: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
