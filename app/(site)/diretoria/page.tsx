import type { Metadata } from "next";
import { BoardMemberCard } from "@/components/site/board-member-card";
import { PageHero } from "@/components/site/page-hero";
import { clubFallbacks } from "@/lib/fallbacks";
import { getPageDiretoria } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Diretoria",
  description:
    "Diretoria e governança do Clube Desportivo Guajiru — gestão não remunerada conforme estatuto.",
  keywords: ["diretoria Guajiru", "governança clube esportivo", "Extremoz"],
};

export default async function DiretoriaPage() {
  const page = await getPageDiretoria();

  const boardMembers = page?.board_members?.length
    ? page.board_members
    : clubFallbacks.boardMembers;

  const fiscalCouncil = page?.fiscal_council?.length
    ? page.fiscal_council
    : clubFallbacks.fiscalCouncil;

  const article13Note = page?.article13_note ?? clubFallbacks.article13Note;

  return (
    <div data-reveal className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
      <PageHero
        eyebrow="Governança"
        title="Diretoria e Conselho Fiscal"
        description="Gestão voluntária do Clube Desportivo Guajiru, com presidente Ivson Ferreira de Lima."
        imageSrc="/modalidades/lutas/42-medalhas.svg"
        imageAlt="Equipe do Guajiru com medalhas"
      />

      <div className="mb-16 mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {boardMembers.map((member) => (
          <BoardMemberCard
            key={`${member.role}-${member.name}`}
            role={member.role}
            name={member.name}
            photo={member.photo}
          />
        ))}
      </div>

      <section className="mb-12 rounded-[2rem] bg-[#12290c] p-8 text-primary-foreground [&_p]:text-primary-foreground/90 [&_li]:text-primary-foreground">
        <h2 className="mb-4 font-[family-name:var(--font-bebas)] text-3xl tracking-wide">
          Conselho Fiscal
        </h2>
        <ul className="space-y-2">
          {fiscalCouncil.map((name) => (
            <li key={name} className="text-base font-medium">
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[2rem] bg-accent p-8">
        <h2 className="mb-2 font-[family-name:var(--font-bebas)] text-2xl tracking-wide text-secondary">
          Artigo 13 do Estatuto
        </h2>
        <p className="text-muted-foreground">{article13Note}</p>
      </section>
    </div>
  );
}
