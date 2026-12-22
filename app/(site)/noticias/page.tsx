import type { Metadata } from "next";
import { NewsCard } from "@/components/site/news-card";
import { SectionHeading } from "@/components/site/section-heading";
import { ModalityCta } from "@/components/site/modality-cta";
import { getAllPosts } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Notícias",
  description: "Notícias e comunicados do Clube Desportivo Guajiru.",
  keywords: ["notícias Guajiru", "comunicados clube esportivo", "remo Extremoz"],
};

export default async function NoticiasPage() {
  const posts = await getAllPosts();

  return (
    <div data-reveal className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
      <SectionHeading
        as="h1"
        eyebrow="Notícias"
        title="Comunicados e novidades"
        description="Acompanhe as atualizações oficiais do clube."
      />

      {posts.length ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {posts.map((post) => (
            <NewsCard key={post.id} post={post} variant="tile" />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">Nenhuma notícia publicada ainda. Volte em breve.</p>
      )}
      <ModalityCta />
    </div>
  );
}
