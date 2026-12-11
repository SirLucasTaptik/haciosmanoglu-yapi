import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/lib/sanity/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projeler`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/hakkimizda`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/gizlilik-politikasi`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/binam-riskli-mi`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-rehberi`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];

  const slugs = await getAllProjectSlugs();
  const projectRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${siteUrl}/projeler/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
