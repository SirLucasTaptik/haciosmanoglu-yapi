import type { MetadataRoute } from "next";
import { getProjectSitemapEntries } from "@/lib/sanity/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Code-defined pages only change with a new deploy, so the build time is their last modification.
  const buildTime = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: buildTime, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projeler`, lastModified: buildTime, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/hakkimizda`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/gizlilik-politikasi`, lastModified: buildTime, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/binam-riskli-mi`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-rehberi`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/kentsel-donusum-istanbul`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.9 },
  ];

  const projects = await getProjectSitemapEntries();
  const projectRoutes: MetadataRoute.Sitemap = projects.map(({ slug, updatedAt }) => ({
    url: `${siteUrl}/projeler/${slug}`,
    // Studio projects: last edit time in Sanity; code-only projects: build time.
    lastModified: updatedAt ? new Date(updatedAt) : buildTime,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
