import Image from "next/image";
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
    <section className="relative overflow-hidden border-b-4 border-accent bg-[#12290c]">
      <div aria-hidden className="absolute inset-0 opacity-45">
        <HeroBackgroundSlider />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(18,41,12,0.97)_8%,rgba(18,41,12,0.88)_46%,rgba(18,41,12,0.35)_78%,rgba(143,70,98,0.45))]"
      />
      <div className="relative mx-auto grid w-full max-w-[110rem] items-center gap-12 px-5 pb-14 pt-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:pb-20 lg:pt-24">
        <div className="hero-readable space-y-7">
          <div className="rise-in flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center rounded-full bg-accent px-4 py-2 text-base font-bold text-foreground">
              Remo · Basquete · Atletismo · Lutas
            </span>
            <p className="text-base font-bold text-primary-foreground">
              Extremoz, RN · Fundado em {foundingDate}
            </p>
          </div>
          <h1 className="rise-in rise-in-1 font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.9] text-primary-foreground">
            Talento é genético.
            <span className="block text-accent">Nós forjamos campeões.</span>
          </h1>
          <p className="rise-in rise-in-2 max-w-2xl text-2xl font-medium leading-snug text-primary-foreground">
            Da lagoa ao tatame: formação de atletas e cidadãos em Extremoz, com esporte
            olímpico, competição nacional e respeito à natureza.
          </p>
          <div className="rise-in rise-in-3 flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Link href="/contato#associar" className="btn-hero-primary">
              Quero me associar
            </Link>
            <Link href="/modalidades" className="btn-hero-outline">
              Conhecer as modalidades
            </Link>
          </div>
        </div>
        <figure className="rise-in rise-in-2 relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_44px_90px_-36px_rgba(0,0,0,0.75)] ring-4 ring-accent/80 lg:aspect-[5/4]">
            <Image
              src="/modalidades/lutas/42-medalhas.svg"
              alt="Equipe Guajiru e Família Caverna com as 42 medalhas do jiu-jítsu"
              fill
              priority
              sizes="(max-width:1024px) 100vw, 720px"
              className="object-cover object-center"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12290c]/95 via-[#12290c]/55 to-transparent px-6 pb-5 pt-16">
              <span className="font-display text-3xl leading-none text-primary-foreground">
                42 medalhas em um dia
              </span>
              <span className="mt-1 block text-base font-semibold text-accent">
                Jiu-jítsu Guajiru e Família Caverna, dezembro de 2026
              </span>
            </figcaption>
          </div>
          <span className="absolute -left-3 -top-5 rotate-[-6deg] rounded-2xl bg-secondary px-5 py-3 font-display text-3xl leading-none text-primary-foreground shadow-xl sm:-left-6">
            17 ouros
          </span>
        </figure>
      </div>
      <dl className="relative grid grid-cols-2 bg-accent lg:grid-cols-4">
        {proof.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-4 border-foreground/15 px-6 py-5 odd:border-r lg:border-r lg:last:border-r-0"
          >
            <dt className="sr-only">{item.label}</dt>
            <dd className="font-display text-5xl leading-none text-foreground">{item.value}</dd>
            <dd className="text-base font-bold leading-snug text-foreground">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
