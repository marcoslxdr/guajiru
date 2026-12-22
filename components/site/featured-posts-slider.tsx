import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/supabase/types";

const categoryLabels: Record<Post["category"], string> = {
  "notícia": "Notícia",
  comunicado: "Comunicado",
};

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function excerpt(post: Post, max = 180) {
  const text = (post.body ?? "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max).trim()}…` : text;
}

export function FeaturedPostsSlider({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  const [featured, ...rest] = posts;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <article className="group relative min-h-[30rem] overflow-hidden rounded-[2rem] shadow-[0_36px_80px_-40px_rgba(18,41,12,0.65)] lg:min-h-[38rem]">
        {featured.cover_image_url ? (
          <Image
            src={featured.cover_image_url}
            alt={featured.title}
            fill
            sizes="(max-width:1024px) 100vw, 980px"
            className="object-cover object-[center_24%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : null}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,41,12,0.96)_4%,rgba(18,41,12,0.55)_42%,transparent_72%)]"
        />
        <span className="absolute left-6 top-6 rounded-full bg-secondary px-4 py-2 text-base font-bold text-primary-foreground shadow-lg">
          Destaque
        </span>
        <div className="absolute inset-x-0 bottom-0 space-y-4 p-7 sm:p-10">
          <p className="flex flex-wrap items-center gap-3 text-base font-bold text-accent">
            <span>{categoryLabels[featured.category]}</span>
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            <time dateTime={featured.published_at ?? undefined}>
              {formatDate(featured.published_at)}
            </time>
          </p>
          <h3 className="max-w-3xl font-display text-[clamp(2.4rem,4.5vw,4.2rem)] leading-[0.98] text-primary-foreground">
            {featured.title}
          </h3>
          <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/90">
            {excerpt(featured)}
          </p>
          <Link
            href={`/noticias/${featured.slug}`}
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-base font-bold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            Ler matéria completa
          </Link>
        </div>
      </article>

      <div className="flex flex-col gap-6">
        {rest.map((post) => (
          <article
            key={post.id}
            className="group grid flex-1 overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_54px_-36px_rgba(18,41,12,0.5)] sm:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="relative min-h-52 overflow-hidden">
              {post.cover_image_url ? (
                <Image
                  src={post.cover_image_url}
                  alt={post.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              ) : null}
            </div>
            <div className="flex flex-col justify-center space-y-3 p-7">
              <p className="flex flex-wrap items-center gap-2.5 text-sm font-bold uppercase tracking-wide text-secondary">
                <span>{categoryLabels[post.category]}</span>
                <span aria-hidden className="size-1.5 rounded-full bg-secondary" />
                <time dateTime={post.published_at ?? undefined}>
                  {formatDate(post.published_at)}
                </time>
              </p>
              <h3 className="font-display text-3xl leading-[1.02] text-foreground">
                {post.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {excerpt(post, 130)}
              </p>
              <Link
                href={`/noticias/${post.slug}`}
                className="inline-flex min-h-12 items-center gap-2 text-base font-bold text-primary"
              >
                Ler matéria <span aria-hidden>→</span>
              </Link>
            </div>
          </article>
        ))}
        <aside className="rounded-[2rem] bg-[#12290c] p-7 text-primary-foreground sm:p-8">
          <p className="font-display text-3xl leading-tight">
            O Guajiru compete o ano inteiro.
          </p>
          <p className="mt-2 text-base leading-relaxed text-primary-foreground/85">
            Resultados, seletivas e bastidores saem primeiro no Instagram do clube.
          </p>
          <a
            href="https://www.instagram.com/clubedeguajiru/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-base font-bold text-foreground"
          >
            Seguir @clubedeguajiru
          </a>
        </aside>
      </div>
    </div>
  );
}
