import type { Metadata } from "next";
import { BodyText } from "@/components/body-text";
import { PageHero } from "@/components/site/page-hero";
import { clubFallbacks } from "@/lib/fallbacks";
import { getPageInstitucional } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Institucional",
  description:
    "Missão, visão e valores do Clube Desportivo Guajiru — esporte e preservação ambiental em Extremoz, RN.",
  keywords: ["clube esportivo Extremoz", "missão Guajiru", "remo RN"],
};

function resolveValues(valueNames: string[] | null | undefined) {
  const names = valueNames?.length
    ? valueNames
    : clubFallbacks.values.map((value) => value.name);

  return names.map((name) => {
    const fallback = clubFallbacks.values.find((value) => value.name === name);
    return { name, description: fallback?.description ?? "" };
  });
}

export default async function InstitucionalPage() {
  const page = await getPageInstitucional();
  const values = resolveValues(page?.values);

  return (
    <div data-reveal className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
      <PageHero
        eyebrow="Institucional"
        title="Quem somos"
        description="Esporte, consciência ambiental e impacto social no Rio Grande do Norte."
        imageSrc="/modalidades/remo/01.jpeg"
        imageAlt="Remo do Guajiru na lagoa de Extremoz"
      />

      <div className="mb-12 mt-14 max-w-4xl text-lg">
        <BodyText text={clubFallbacks.institutionalIntro} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-[2rem] bg-[#12290c] p-8 text-primary-foreground sm:p-10 [&_p]:text-primary-foreground/90">
          <h2 className="font-display text-5xl leading-none text-accent">Missão</h2>
          <BodyText text={page?.mission ?? clubFallbacks.mission} />
        </section>
        <section className="space-y-4 rounded-[2rem] bg-accent p-8 text-foreground sm:p-10">
          <h2 className="font-display text-5xl leading-none">Visão</h2>
          <BodyText text={page?.vision ?? clubFallbacks.vision} />
        </section>
      </div>

      <section className="mt-12 space-y-6">
        <div>
          <h2 className="font-display text-5xl leading-none text-foreground">Valores</h2>
          <p className="mt-2 text-muted-foreground">
            Os princípios que guiam cada passo do nosso clube:
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <li
              key={value.name}
              className="rounded-[2rem] border-2 border-primary/25 bg-surface p-7"
            >
              <p className="font-display text-3xl leading-none text-primary">{value.name}</p>
              {value.description ? (
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
