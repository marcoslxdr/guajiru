import type { Metadata } from "next";
import { ModalityCard } from "@/components/site/modality-card";
import { ModalityCta } from "@/components/site/modality-cta";
import { PageHero } from "@/components/site/page-hero";
import { getAllModalities } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Modalidades",
  description:
    "Remo, basquete, atletismo e lutas no Clube Desportivo Guajiru: treinos, formação de atletas e esporte em Extremoz, RN.",
  keywords: ["modalidades Guajiru", "basquete Extremoz", "remo Extremoz", "atletismo RN", "jiu-jítsu Extremoz"],
};

export default async function ModalidadesPage() {
  const modalities = await getAllModalities();

  return (
    <div data-reveal className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
      <PageHero
        eyebrow="Esporte"
        title="Nossas modalidades"
        description="Remo na lagoa, basquete na quadra, atletismo em pista e lutas no tatame: formação esportiva no Clube Desportivo Guajiru."
        imageSrc="/modalidades/atletismo/eventos/trofeu-brasil-2025.jpg"
        imageAlt="Guajiru no Troféu Brasil de Atletismo"
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {modalities.map((modality) => (
          <ModalityCard key={modality.slug} modality={modality} />
        ))}
      </div>

      <ModalityCta />
    </div>
  );
}
