import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ModalityCta } from "@/components/site/modality-cta";
import { ModalityGallery } from "@/components/site/modality-gallery";
import { ModalityHighlights } from "@/components/site/modality-highlights";
import { ModalityInfoPanel } from "@/components/site/modality-info-panel";
import { SectionHeading } from "@/components/site/section-heading";
import { getAllModalitySlugs, getModalityBySlug } from "@/lib/supabase/queries";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const accentClasses = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-primary-foreground",
  accent: "bg-accent text-foreground",
} as const;

export async function generateStaticParams() {
  const slugs = await getAllModalitySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const modality = await getModalityBySlug(slug);

  if (!modality) return { title: "Modalidade não encontrada" };

  return {
    title: modality.name,
    description: modality.shortDescription,
    keywords: modality.keywords,
  };
}

export default async function ModalityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const modality = await getModalityBySlug(slug);

  if (!modality) notFound();

  return (
    <>
      {modality.slug === "lutas" || modality.slug === "atletismo" ? (
        <section className="relative overflow-hidden border-b-4 border-accent bg-[linear-gradient(120deg,#16300f_20%,#2f5c22_62%,#8f4662)]">
          <div className="relative mx-auto grid w-full max-w-[110rem] items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-10 lg:py-20">
            <div className="hero-readable space-y-5">
              <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-foreground">Modalidade{modality.slug === "lutas" ? " · Jiu-jítsu" : ""}</span>
              <h1 className="font-display text-[clamp(3.4rem,7vw,6.5rem)] leading-[0.94] text-primary-foreground">{modality.name}</h1>
              <p className="max-w-xl text-xl leading-relaxed text-primary-foreground">{modality.shortDescription}</p>
              <dl className="grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl bg-primary-foreground/25">
                {(modality.slug === "lutas" ? [["17","ouros"],["13","pratas"],["12","bronzes"]] : [["2","ouros no Estadual"],["1","bronze no Estadual"],["2025","Troféu Brasil"]]).map(([v,l]) => (
                  <div key={l} className="bg-foreground/50 px-4 py-3 text-center">
                    <dd className="font-display text-4xl leading-none text-accent">{v}</dd>
                    <dd className="mt-1 text-sm font-semibold text-primary-foreground">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="relative aspect-square overflow-hidden rounded-[2rem] shadow-[0_36px_80px_-36px_rgba(0,0,0,0.65)] lg:aspect-[4/3]">
              <Image src={modality.heroImage.src} alt={modality.heroImage.alt} fill priority sizes="(max-width:1024px) 100vw, 760px" className="object-cover object-center" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent px-6 pb-5 pt-14 text-base font-semibold text-primary-foreground">
                {modality.slug === "lutas" ? "Equipe Guajiru e Família Caverna com as 42 medalhas" : "Guajiru no Troféu Brasil de Atletismo 2025"}
              </figcaption>
            </figure>
          </div>
        </section>
      ) : (
      <section className="relative min-h-[min(58vh,620px)] overflow-hidden border-b-4 border-accent">
        <Image src={modality.heroImage.src} alt={modality.heroImage.alt} fill priority sizes="100vw" className="hero-kenburns object-cover object-center" />
        <div aria-hidden className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[min(58vh,620px)] w-full max-w-[110rem] flex-col justify-end px-5 pb-12 pt-28 sm:px-8 lg:px-10">
          <div className="hero-readable max-w-3xl space-y-4">
            <span className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-bold ${accentClasses[modality.accent]}`}>Modalidade</span>
            <h1 className="font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.94] text-primary-foreground">{modality.name}</h1>
            <p className="max-w-2xl text-xl leading-relaxed text-primary-foreground">{modality.shortDescription}</p>
          </div>
        </div>
      </section>
      )}

      <div className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
        <section>
          <SectionHeading eyebrow="Sobre" title={`${modality.name} no Guajiru`} />
          <div className="grid max-w-none gap-6 text-lg lg:grid-cols-2">
            <p className="text-lg leading-relaxed text-muted-foreground">{modality.description}</p>
            {modality.introParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {modality.highlights.length > 0 ? (
          <section className="mt-16">
            <SectionHeading eyebrow="Destaques" title="O que define esta modalidade" />
            <ModalityHighlights highlights={modality.highlights} />
          </section>
        ) : null}

        <section className="mt-16">
          <SectionHeading eyebrow="Formação" title="O que o atleta desenvolve" />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            {modality.trainingFocus.length > 0 ? (
              <ul className="space-y-3">
                {modality.trainingFocus.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-foreground"
                  >
                    <span aria-hidden className="mt-0.5 text-primary">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Conteúdo em atualização.</p>
            )}
            <ModalityInfoPanel
              location={modality.location}
              audience={modality.audience}
              trainingSchedule={modality.trainingSchedule}
            />
          </div>
        </section>

        {modality.gallery.length > 0 ? (
          <section className="mt-16">
            <SectionHeading
              eyebrow="Galeria"
              title="Momentos da modalidade"
              description={`Treinos e competições de ${modality.name.toLowerCase()} no Clube Desportivo Guajiru.`}
            />
            <ModalityGallery images={modality.gallery} />
          </section>
        ) : null}

        <ModalityCta />
      </div>
    </>
  );
}
