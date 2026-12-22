import Link from "next/link";
import { HeroBackgroundSlider } from "@/components/site/hero-background-slider";

const proof = [
  { value: "42", label: "medalhas no jiu-jítsu em 2026" },
  { value: "14ª", label: "do país: basquete Sub-15 feminino" },
  { value: "4", label: "modalidades em Extremoz" },
  { value: "2024", label: "ano de fundação do clube" },
];

export function Hero({ foundingDate }: { slogan?: string; foundingDate: string }) {
  return (
    <section className="relative overflow-hidden border-b-4 border-accent bg-foreground">
      <HeroBackgroundSlider />
      <div aria-hidden className="hero-overlay absolute inset-0" />
      <div className="relative mx-auto flex min-h-[min(92vh,960px)] w-full max-w-[110rem] flex-col justify-end px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-10 lg:justify-center lg:pb-20">
        <div className="hero-readable max-w-3xl space-y-6">
          <div className="rise-in flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-foreground">
              Remo · Basquete · Atletismo · Lutas
            </span>
            <p className="rounded-full bg-foreground/55 px-3.5 py-1.5 text-base font-bold text-primary-foreground backdrop-blur-sm">
              Extremoz, RN · Fundado em {foundingDate}
            </p>
          </div>
          <h1 className="rise-in rise-in-1 font-display text-[clamp(3.4rem,8.5vw,7rem)] leading-[0.94] text-primary-foreground">
            Talento é genético.
            <span className="block text-accent">Nós forjamos campeões.</span>
          </h1>
          <p className="rise-in rise-in-2 max-w-2xl rounded-2xl bg-foreground/45 px-5 py-4 text-xl leading-relaxed text-primary-foreground backdrop-blur-sm sm:text-2xl">
            Da lagoa ao tatame: formação de atletas e cidadãos em Extremoz, com esporte olímpico, competição nacional e respeito à natureza.
          </p>
          <div className="rise-in rise-in-3 flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Link href="/contato#associar" className="btn-hero-primary">Quero me associar</Link>
            <Link href="/modalidades" className="btn-hero-outline">Conhecer as modalidades</Link>
          </div>
        </div>
        <dl className="rise-in rise-in-3 mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary-foreground/25 backdrop-blur-md lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="bg-foreground/55 px-5 py-4">
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-display text-4xl leading-none text-accent">{item.value}</dd>
              <dd className="mt-1.5 text-base font-semibold leading-snug text-primary-foreground">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
