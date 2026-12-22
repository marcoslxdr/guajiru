import type { Metadata } from "next";
import { AssociacaoForm } from "@/components/forms/associacao-form";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/site/section-heading";
import { clubFallbacks } from "@/lib/fallbacks";
import { getAllModalities, getSiteSettings } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com o Clube Desportivo Guajiru ou manifeste interesse em se associar.",
  keywords: ["contato Guajiru", "associar clube esportivo", "Extremoz remo"],
};

export default async function ContatoPage() {
  const [settings, modalities] = await Promise.all([getSiteSettings(), getAllModalities()]);
  const modalityOptions = modalities.map((modality) => modality.name);
  const lat = settings?.map_lat ?? clubFallbacks.mapLat;
  const lng = settings?.map_lng ?? clubFallbacks.mapLng;
  const address = settings?.address ?? clubFallbacks.address;

  return (
    <div data-reveal className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
      <SectionHeading as="h1" eyebrow="Contato" title="Fale com o clube" description={address} />

      <div className="mb-12 grid gap-4 rounded-3xl border border-border bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-secondary">WhatsApp</p>
          <a
            href="https://wa.me/5584998500926?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20Clube%20Desportivo%20Guajiru."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block font-semibold text-primary hover:underline"
          >
            (84) 99850-0926
          </a>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-secondary">Endereço</p>
          <p className="mt-1 font-semibold text-foreground">R. Ver. Carmélio Pignatário, Extremoz, RN</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-secondary">E-mail e Instagram</p>
          <a href="mailto:diretoria@clubeguajiru.org.br" className="mt-1 block font-semibold text-primary hover:underline">diretoria@clubeguajiru.org.br</a>
          <a href="https://www.instagram.com/clubedeguajiru" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">@clubedeguajiru</a>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-secondary">Funcionamento</p>
          <p className="mt-1 font-semibold text-foreground">Seg a sex, 5h às 17h30 · Sáb, 5h às 12h</p>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <section id="contato" className="scroll-mt-28">
          <h2 className="mb-3 font-display text-4xl tracking-wide">Contato geral</h2>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-muted-foreground">Para parcerias, imprensa, documentos e assuntos institucionais.</p>
          <ContactForm />
        </section>

        <section id="associar" className="scroll-mt-28">
          <h2 className="mb-3 font-display text-4xl tracking-wide">Quero me associar</h2>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-muted-foreground">Para treinar no clube: escolha a modalidade e envie seus dados. A diretoria retorna pelo contato informado com categorias, horários e próximos passos.</p>
          <AssociacaoForm modalityOptions={modalityOptions} />
        </section>
      </div>

      <section className="mt-16">
        <h2 className="mb-4 font-[family-name:var(--font-bebas)] text-3xl tracking-wide">Localização</h2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Mapa Extremoz RN"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.006}%2C${lat - 0.006}%2C${lng + 0.006}%2C${lat + 0.006}&layer=mapnik&marker=${lat}%2C${lng}`}
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
