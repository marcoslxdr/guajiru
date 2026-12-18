import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brand";
import { getAllModalities, getAllPosts } from "@/lib/supabase/queries";

const baseUrl = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, modalities] = await Promise.all([getAllPosts(), getAllModalities()]);
  const staticRoutes = [
    "",
    "/institucional",
    "/historia",
    "/diretoria",
    "/noticias",
    "/transparencia",
    "/contato",
    "/modalidades",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })),
    ...modalities.map((modality) => ({
      url: `${baseUrl}/modalidades/${modality.slug}`,
      lastModified: new Date(),
    })),
    ...posts.map((post) => ({
      url: `${baseUrl}/noticias/${post.slug}`,
      lastModified: post.published_at ? new Date(post.published_at) : new Date(),
    })),
  ];
}
