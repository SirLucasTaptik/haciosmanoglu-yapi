import type { MetadataRoute } from "next";
import { getAllPosts, getProjectSitemapEntries } from "@/lib/sanity/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Code-defined pages only change with a new deploy, so the build time is their last modification.
  const buildTime = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: buildTime, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projeler`, lastModified: buildTime, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/yapi-kalitemiz`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/hakkimizda`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/iletisim`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/gizlilik-politikasi`, lastModified: buildTime, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/binam-riskli-mi`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-rehberi`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/kentsel-donusum-istanbul`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-mudurlugu`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-ofisi`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/kentsel-donusum-avukati-bakirkoy`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/istanbul-kentsel-donusum-kira-yardimi-ne-kadar`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-kentsel-donusum-kat-izni`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/kentsel-donusumde-mansart-cati`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/kentsel-donusum-istanbul-yarisi-bizden`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/muteahhit-secimi-ve-teklif-karsilastirma`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/bakirkoy-muteahhit-hizmetlerinde-guvenin-ve-kalitenin-adresi`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/riskli-yapi-tespiti-ve-karot`, lastModified: buildTime, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog`, lastModified: buildTime, changeFrequency: "weekly", priority: 0.7 },
  ];

  const posts = await getAllPosts();
  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const projects = await getProjectSitemapEntries();
  const projectRoutes: MetadataRoute.Sitemap = projects.map(({ slug, updatedAt }) => ({
    url: `${siteUrl}/projeler/${slug}`,
    // Studio projects: last edit time in Sanity; code-only projects: build time.
    lastModified: updatedAt ? new Date(updatedAt) : buildTime,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
