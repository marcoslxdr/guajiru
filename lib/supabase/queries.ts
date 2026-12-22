import { clubFallbacks } from "@/lib/fallbacks";
import { modalityFallbacks } from "@/lib/modalities";
import { staticPosts } from "@/lib/static-posts";
import { createSupabaseClient, hasSupabase } from "./client";
import { mapFallbackModality, mapModalityRow } from "./modality-mapper";
import type {
  GalleryImage,
  Modality,
  PageDiretoria,
  PageHistoria,
  PageInstitucional,
  Post,
  SiteSettings,
  TransparencyDocument,
} from "./types";

export const revalidate = 60;

function getClient() {
  return createSupabaseClient();
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!hasSupabase) return null;
  const supabase = getClient();
  if (!supabase) return null;

  const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  return data;
}

function mergePosts(dbPosts: Post[]): Post[] {
  const slugs = new Set(dbPosts.map((post) => post.slug));
  return [...dbPosts, ...staticPosts.filter((post) => !slugs.has(post.slug))].sort(
    (a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""),
  );
}

export async function getLatestPosts(limit = 3): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

export async function getAllPosts(): Promise<Post[]> {
  if (!hasSupabase) return mergePosts([]);
  const supabase = getClient();
  if (!supabase) return mergePosts([]);

  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  return mergePosts(data ?? []);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const staticPost = staticPosts.find((post) => post.slug === slug) ?? null;
  if (!hasSupabase) return staticPost;
  const supabase = getClient();
  if (!supabase) return staticPost;

  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  return data ?? staticPost;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  if (!hasSupabase) return [];
  const supabase = getClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("gallery_images")
    .select("*")
    .eq("published", true)
    .order("training_date", { ascending: false });

  return data ?? [];
}

export async function getTransparencyDocuments(): Promise<TransparencyDocument[]> {
  if (!hasSupabase) return clubFallbacks.transparencyDocuments;
  const supabase = getClient();
  if (!supabase) return clubFallbacks.transparencyDocuments;

  const { data } = await supabase
    .from("transparency_documents")
    .select("*")
    .order("published_at", { ascending: false });

  if (!data?.length) return clubFallbacks.transparencyDocuments;
  return data;
}

export async function getPageInstitucional(): Promise<PageInstitucional | null> {
  if (!hasSupabase) {
    return {
      mission: clubFallbacks.mission,
      vision: clubFallbacks.vision,
      values: clubFallbacks.values.map((value) => value.name),
    };
  }
  const supabase = getClient();
  if (!supabase) return null;

  const { data } = await supabase.from("page_institucional").select("*").eq("id", 1).maybeSingle();
  return data;
}

export async function getPageHistoria(): Promise<PageHistoria | null> {
  if (!hasSupabase) {
    return {
      narrative: clubFallbacks.historyIntro,
      founders: clubFallbacks.founders,
    };
  }
  const supabase = getClient();
  if (!supabase) return null;

  const { data } = await supabase.from("page_historia").select("*").eq("id", 1).maybeSingle();
  return data;
}

export async function getPageDiretoria(): Promise<PageDiretoria | null> {
  if (!hasSupabase) {
    return {
      board_members: clubFallbacks.boardMembers,
      fiscal_council: clubFallbacks.fiscalCouncil,
      article13_note: clubFallbacks.article13Note,
    };
  }
  const supabase = getClient();
  if (!supabase) return null;

  const { data } = await supabase.from("page_diretoria").select("*").eq("id", 1).maybeSingle();
  if (!data?.board_members) return data;
  const board = data.board_members.map((member) =>
    member.name.includes("Ivson")
      ? { ...member, role: "Presidente" }
      : member.name.includes("Altair") && member.role === "Presidente"
        ? { ...member, role: "Vice-presidente" }
        : member,
  );
  board.sort((a, b) => Number(b.role === "Presidente") - Number(a.role === "Presidente"));
  return { ...data, board_members: board };
}

export async function getContactEmail(): Promise<string | null> {
  const settings = await getSiteSettings();
  return settings?.contact_email ?? process.env.CONTACT_EMAIL ?? null;
}

export async function getAllModalities(): Promise<Modality[]> {
  if (!hasSupabase) {
    return modalityFallbacks.map(mapFallbackModality);
  }

  const supabase = getClient();
  if (!supabase) {
    return modalityFallbacks.map(mapFallbackModality);
  }

  const { data } = await supabase
    .from("modalities")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (!data?.length) {
    return modalityFallbacks.map(mapFallbackModality);
  }

  const dbModalities = data.map((row) => {
    const modality = mapModalityRow(row);
    const curated = modalityFallbacks.find((item) => item.slug === modality.slug);
    return curated
      ? { ...modality, heroImage: curated.heroImage, gallery: curated.gallery }
      : modality;
  });
  const dbSlugs = new Set(dbModalities.map((modality) => modality.slug));
  const extras = modalityFallbacks
    .filter((modality) => !dbSlugs.has(modality.slug))
    .map(mapFallbackModality);
  return [...dbModalities, ...extras];
}

export async function getModalityBySlug(slug: string): Promise<Modality | null> {
  const modalities = await getAllModalities();
  return modalities.find((modality) => modality.slug === slug) ?? null;
}

export async function getAllModalitySlugs(): Promise<string[]> {
  const modalities = await getAllModalities();
  return modalities.map((modality) => modality.slug);
}
