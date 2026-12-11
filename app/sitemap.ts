import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/lib/sanity/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projeler`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/hakkimizda`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/gizlilik-politikasi`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/binam-riskli-mi`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-rehberi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/kentsel-donusum-istanbul`, changeFrequency: "monthly", priority: 0.9 },
  ];

  const slugs = await getAllProjectSlugs();
  const projectRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${siteUrl}/projeler/${slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
