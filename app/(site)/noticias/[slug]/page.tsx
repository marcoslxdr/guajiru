import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BodyText } from "@/components/body-text";
import { getAllPosts, getPostBySlug } from "@/lib/supabase/queries";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Notícia não encontrada" };

  return {
    title: post.title,
    description: (post.body ?? "").replace(/[#*_>]/g, "").split("\n").find((line) => line.trim().length > 40)?.slice(0, 155) ?? post.title,
  };
}

export default async function NoticiaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8">
      <Link href="/noticias" className="link-arrow text-base"><span aria-hidden>←</span> Todas as notícias</Link>
      <p className="text-sm uppercase tracking-wide text-secondary">{post.category}</p>
      <h1 className="mt-2 font-[family-name:var(--font-bebas)] text-5xl tracking-wide">{post.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {post.published_at
          ? new Date(post.published_at).toLocaleDateString("pt-BR")
          : null}
      </p>
      {post.cover_image_url ? (
        <Image
          src={post.cover_image_url}
          alt={post.title}
          width={1200}
          height={630}
          className="mt-8 aspect-[16/9] w-full rounded-[2rem] object-cover shadow-[0_32px_70px_-36px_rgba(26,26,26,0.5)]"
        />
      ) : null}
      <div className="mt-10 text-lg">
        <BodyText text={post.body} />
      </div>
      <div className="mt-14 rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground sm:px-10">
        <h2 className="font-display text-4xl leading-tight">Faça parte do Guajiru</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-primary-foreground/90">Remo, basquete, atletismo e lutas em Extremoz. Manifeste interesse e a diretoria retorna com os próximos passos.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/contato#associar" className="btn-hero-primary">Quero me associar</Link>
          <Link href="/noticias" className="btn-hero-outline">Mais notícias</Link>
        </div>
      </div>
    </article>
  );
}
