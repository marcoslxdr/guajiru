import type { Metadata } from "next";
import { BodyText } from "@/components/body-text";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { clubFallbacks } from "@/lib/fallbacks";
import { getPageHistoria } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "História",
  description:
    "História do Clube Desportivo Guajiru — remo, movimento olímpico e fundação em Extremoz, RN.",
  keywords: ["história Guajiru", "remo Extremoz", "clube esportivo RN"],
};

const modalityLabel: Record<string, string> = {
  clube: "Clube",
  basquete: "Basquete",
  atletismo: "Atletismo",
  remo: "Remo",
};

export default async function HistoriaPage() {
  const page = await getPageHistoria();
  const founders = page?.founders?.length ? page.founders : clubFallbacks.founders;
  const milestones = clubFallbacks.historyMilestones;

  return (
    <div data-reveal className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
      <PageHero
        eyebrow="História"
        title="Origem do clube"
        description="Movimento olímpico e remo na lagoa de Extremoz, desde 1º de março de 2024."
        imageSrc="/modalidades/atletismo/eventos/estadual-2025.jpg"
        imageAlt="Atletas do Guajiru em competição nacional"
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <BodyText text={page?.narrative ?? clubFallbacks.historyIntro} />
        <aside className="rounded-[2rem] bg-[#12290c] p-8 text-primary-foreground">
          <h2 className="mb-5 font-display text-4xl leading-none text-accent">
            Fundadores
          </h2>
          <ul className="space-y-4">
            {founders.map((founder) => (
              <li key={founder.name}>
                <p className="text-xl font-bold">{founder.name}</p>
                {founder.bio ? (
                  <p className="text-sm text-muted-foreground">{founder.bio}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="mt-20">
        <SectionHeading
          eyebrow="Linha do tempo"
          title="Marcos do clube"
          description="Eventos realizados e participações em ordem cronológica."
        />
        <ol className="mt-10 grid gap-5 lg:grid-cols-2">
          {milestones.map((milestone) => (
            <li key={`${milestone.date}-${milestone.title}`} className="rounded-[2rem] border border-border bg-surface p-7">
              <div className="flex flex-wrap items-center gap-2">
                <time className="rounded-full bg-accent px-3 py-1 text-base font-bold text-foreground">{milestone.date}</time>
                {milestone.modality ? (
                  <span className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-primary-foreground">
                    {modalityLabel[milestone.modality] ?? milestone.modality}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-4 font-display text-3xl leading-tight text-foreground">
                {milestone.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {milestone.summary}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
