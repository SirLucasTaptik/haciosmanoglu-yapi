import type { MetadataRoute } from "next";
import { groq } from "next-sanity";
import { getAllProjectSlugs } from "@/lib/sanity/content";
import { sanityClient } from "@/lib/sanity/client";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

const projectUpdatedAtQuery = groq`*[_type == "project" && defined(slug.current)]{"slug": slug.current, _updatedAt}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Sitemap is generated at build/deploy time, so this is the date the site content was last published.
  const buildDate = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: buildDate, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projeler`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/hakkimizda`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/binam-riskli-mi`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.8 },
  ];

  // Projects edited in Sanity Studio use their real last-edit date.
  const updatedDocs: { slug: string; _updatedAt?: string }[] = sanityClient
    ? await sanityClient.fetch(projectUpdatedAtQuery).catch(() => [])
    : [];
  const updatedAtBySlug = new Map((updatedDocs ?? []).map((d) => [d.slug, d._updatedAt]));

  const slugs = await getAllProjectSlugs();
  const projectRoutes: MetadataRoute.Sitemap = slugs.map((slug) => {
    const updatedAt = updatedAtBySlug.get(slug);
    return {
      url: `${siteUrl}/projeler/${slug}`,
      lastModified: updatedAt ? new Date(updatedAt) : buildDate,
      changeFrequency: "weekly",
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...projectRoutes];
}
