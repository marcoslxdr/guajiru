import Image from "next/image";
import Link from "next/link";
import { FeaturedPostsSlider } from "@/components/site/featured-posts-slider";
import { Hero } from "@/components/site/hero";
import { NewsCard } from "@/components/site/news-card";
import { SectionHeading } from "@/components/site/section-heading";
import { SportsOrganizationJsonLd } from "@/components/seo/json-ld";
import { ModalityCard } from "@/components/site/modality-card";
import { ModalityCta } from "@/components/site/modality-cta";
import { clubFallbacks } from "@/lib/fallbacks";
import { getAllModalities, getGalleryImages, getLatestPosts } from "@/lib/supabase/queries";

export default async function HomePage() {
  const [posts, gallery, modalities] = await Promise.all([
    getLatestPosts(6),
    getGalleryImages(),
    getAllModalities(),
  ]);
  const sliderPosts = posts.slice(0, 3);
  const gridPosts = posts.slice(3);

  return (
    <>
      <SportsOrganizationJsonLd />
      <Hero slogan={clubFallbacks.slogan} foundingDate={clubFallbacks.foundingDate} />
      <div aria-hidden className="overflow-hidden bg-accent py-3">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-2xl tracking-wide text-foreground">
          {[0,1].map((n) => (
            <span key={n} className="flex gap-10">
              {["Remo na lagoa","Basquete Sub-15 entre as melhores do país","Atletismo no Troféu Brasil","42 medalhas no jiu-jítsu","Extremoz · Rio Grande do Norte"].map((t) => (
                <span key={t}>{t} <span className="text-primary">✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section data-reveal className="relative overflow-hidden border-b border-border bg-surface">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-8 h-44 w-44 rounded-full bg-accent/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-12 bottom-12 h-36 w-36 rounded-full bg-highlight/20 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Notícias"
              title="Últimas novidades"
              description="Comunicados e notícias do clube."
            />
            <Link href="/noticias" className="btn-outline shrink-0">
              Ver todas as notícias
            </Link>
          </div>

          <FeaturedPostsSlider posts={sliderPosts} />

          {gridPosts.length > 0 ? (
            <div className="mt-14 border-t border-border pt-14">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <h3 className="font-display text-3xl leading-tight text-foreground">Mais notícias</h3>
                <p className="text-sm text-muted-foreground">Acompanhe o que acontece no clube</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <NewsCard key={post.id} post={post} variant="tile" />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section data-reveal className="border-b border-border bg-background">
        <div className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
          <SectionHeading
            eyebrow="Valores"
            title="O que nos move"
            description="Os princípios que guiam cada passo do nosso clube."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clubFallbacks.values.map((value, index) => (
              <li
                key={value.name}
                className={`rounded-3xl border p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-28px_rgba(95,146,53,0.45)] ${
                  index % 3 === 0
                    ? "border-primary/20 bg-primary/5"
                    : index % 3 === 1
                      ? "border-accent/30 bg-accent/10"
                      : "border-secondary/30 bg-surface"
                }`}
              >
                <p aria-hidden className="font-display text-4xl leading-none text-[#1e4518]">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-lg font-bold text-foreground">{value.name}</p>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-reveal className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Esporte"
              title="Nossas modalidades"
              description="Remo na lagoa, basquete na quadra, atletismo em pista e campo e lutas no tatame."
            />
            <Link href="/modalidades" className="btn-outline shrink-0">
              Ver modalidades
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {modalities.map((modality) => (
              <ModalityCard key={modality.slug} modality={modality} />
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-[110rem] px-5 py-20 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Missão" title="Esporte e natureza em Extremoz" description={clubFallbacks.mission} />
            <Link href="/institucional" className="link-arrow text-base">
              Conheça missão, visão e valores <span aria-hidden>→</span>
            </Link>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_32px_70px_-36px_rgba(26,26,26,0.5)]">
            <Image src="/eventos/basquete/cbi-sub15-feminino-2025/01.jpg" alt="Equipe Sub-15 feminina do Guajiru em competição nacional" fill sizes="(max-width:1024px) 100vw, 640px" className="object-cover object-[center_18%]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent px-6 pb-5 pt-14 text-base font-semibold text-primary-foreground">
              Basquete Sub-15 feminino: 14ª melhor equipe do país no CBI 2025
            </figcaption>
          </figure>
        </div>
        <ModalityCta />
      </section>

      <section data-reveal className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-[110rem] px-5 py-20 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Perguntas frequentes" title="O Guajiru em respostas diretas" description="O essencial sobre o clube, para atletas, famílias e parceiros." />
          <div className="grid gap-4 lg:grid-cols-2">
            {[
              ["O que é o Clube Desportivo Guajiru?", "Clube poliesportivo de Extremoz, no Rio Grande do Norte, fundado em 1º de março de 2024 por Altair Luiz de Souza Júnior e Ivson Ferreira de Lima. Forma atletas em remo, basquete, atletismo e lutas."],
              ["Quais modalidades o clube oferece?", "Remo na lagoa de Extremoz, basquete em quadra, atletismo em pista e campo e lutas, com jiu-jítsu em parceria com a Família Caverna e o professor Tullhão."],
              ["Quais são os resultados recentes?", "42 medalhas no jiu-jítsu em dezembro de 2026, basquete Sub-15 feminino como 14ª melhor equipe do país no CBI 2025 e participação no Troféu Brasil de Atletismo 2025."],
              ["Como falo com o clube ou me associo?", "Pelo WhatsApp (84) 99850-0926 ou pelo formulário de associação na página de contato. A diretoria retorna com os próximos passos."],
            ].map(([q, a]) => (
              <details key={q} className="group rounded-3xl border border-border bg-background p-6 open:shadow-[0_20px_44px_-30px_rgba(95,146,53,0.5)]">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-foreground marker:hidden">{q}<span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xl font-bold transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-10 py-20">
          <SectionHeading eyebrow="Treinos" title="Galeria" description="Momentos dos treinos na lagoa." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.slice(0, 6).map((image) => (
              <figure key={image.id} className="overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src={image.image_url}
                  alt={image.caption ?? "Treino do clube"}
                  width={480}
                  height={360}
                  className="aspect-[4/3] w-full object-cover"
                />
                {image.caption ? (
                  <figcaption className="px-4 py-3 text-sm text-muted-foreground">{image.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
