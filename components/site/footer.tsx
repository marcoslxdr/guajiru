import Image from "next/image";
import Link from "next/link";
import { CLUB_LOGO } from "@/lib/brand";

const nav = [
  ["/institucional", "Institucional"], ["/historia", "História"], ["/diretoria", "Diretoria"],
  ["/noticias", "Notícias"], ["/transparencia", "Transparência"], ["/contato", "Contato"],
] as const;
const modalities = [
  ["/modalidades/remo", "Remo"], ["/modalidades/basquete", "Basquete"],
  ["/modalidades/atletismo", "Atletismo"], ["/modalidades/lutas", "Lutas"],
] as const;

export function Footer({ address }: { address?: string }) {
  return (
    <footer className="mt-auto bg-foreground text-primary-foreground">
      <div className="mx-auto w-full max-w-[110rem] px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="space-y-5">
            <Link href="/" className="inline-flex min-h-12 items-center gap-3">
              <Image src={CLUB_LOGO.src} alt="" width={CLUB_LOGO.width} height={CLUB_LOGO.height} className="h-14 w-auto" aria-hidden />
              <span>
                <span className="block font-display text-3xl leading-none">Clube Guajiru</span>
                <span className="mt-1 block text-base text-primary-foreground/75">Talento é genético: nós forjamos campeões</span>
              </span>
            </Link>
            <p className="max-w-sm text-base leading-relaxed text-primary-foreground/80">
              Clube Desportivo Guajiru: remo, basquete, atletismo e lutas em Extremoz, Rio Grande do Norte, desde 2024.
            </p>
            <div className="flex items-center gap-4">
              <Image src="/sfa.png" alt="Selo de Formação de Atletas CBC" width={60} height={60} className="h-14 w-auto rounded-xl bg-primary-foreground p-1" />
              <p className="text-base leading-snug text-primary-foreground/75">Selo de Formação<br />de Atletas CBC</p>
            </div>
          </div>
          <nav aria-label="Rodapé">
            <p className="mb-4 font-display text-xl text-accent">Navegação</p>
            <ul className="space-y-1 text-base">
              {nav.map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-flex min-h-11 items-center text-primary-foreground/85 transition-colors hover:text-accent">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Modalidades">
            <p className="mb-4 font-display text-xl text-accent">Modalidades</p>
            <ul className="space-y-1 text-base">
              {modalities.map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-flex min-h-11 items-center text-primary-foreground/85 transition-colors hover:text-accent">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-4 font-display text-xl text-accent">Contato</p>
            <address className="space-y-3 text-base not-italic leading-relaxed text-primary-foreground/85">
              <p>{address ?? "R. Ver. Carmélio Pignatário, Extremoz, RN"}</p>
              <p>Seg a sex, 5h às 17h30 · Sáb, 5h às 12h</p>
              <p><a className="font-semibold text-accent hover:underline" href="https://wa.me/5584998500926" target="_blank" rel="noreferrer">WhatsApp (84) 99850-0926</a></p>
              <p><a className="hover:text-accent hover:underline" href="mailto:diretoria@clubeguajiru.org.br">diretoria@clubeguajiru.org.br</a></p>
              <p><a className="hover:text-accent hover:underline" href="https://www.instagram.com/clubedeguajiru" target="_blank" rel="noreferrer">Instagram @clubedeguajiru</a></p>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-base text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Clube Desportivo Guajiru · Extremoz, RN</p>
          <p>Gestão transparente e voluntária</p>
        </div>
      </div>
    </footer>
  );
}
