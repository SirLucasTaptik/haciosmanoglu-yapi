import { sanityClient } from "@/lib/sanity/client";
import {
  homepageHeroQuery,
  aboutContentQuery,
  contactInfoQuery,
  projectsByStatusQuery,
  projectBySlugQuery,
  allProjectSlugsQuery,
  testimonialsQuery,
  projectsMapQuery,
  allPostsQuery,
  postBySlugQuery,
} from "@/lib/sanity/queries";
import { mapProjectToCard } from "@/lib/sanity/mappers";
import { urlForImage } from "@/lib/sanity/image";
import { DEFAULT_HERO, DEFAULT_ABOUT, DEFAULT_CONTACT } from "@/lib/data/fallback";
import { STATIC_PROJECTS } from "@/lib/data/projects";
import { STATIC_POSTS } from "@/lib/data/posts";
import type { PostData } from "@/types/post";
import type { ProjectCardData, ProjectStatus } from "@/types/project";
import type { PortableTextBlock } from "sanity";

export interface HomepageHeroData {
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  backgroundImageUrl: string;
  stats: { label: string; value: string }[];
}

export async function getHomepageHero(): Promise<HomepageHeroData> {
  if (!sanityClient) return DEFAULT_HERO;

  const doc = await sanityClient.fetch(homepageHeroQuery).catch(() => null);
  if (!doc) return DEFAULT_HERO;

  return {
    headline: doc.headline ?? DEFAULT_HERO.headline,
    subheadline: doc.subheadline ?? DEFAULT_HERO.subheadline,
    primaryCtaLabel: doc.primaryCtaLabel ?? DEFAULT_HERO.primaryCtaLabel,
    secondaryCtaLabel: doc.secondaryCtaLabel ?? DEFAULT_HERO.secondaryCtaLabel,
    backgroundImageUrl: doc.backgroundMedia
      ? urlForImage(doc.backgroundMedia).width(1600).height(2000).fit("crop").url()
      : DEFAULT_HERO.backgroundImageUrl,
    stats:
      doc.stats && doc.stats.length > 0
        ? doc.stats.map((s: { label: string; value: string }) => ({ label: s.label, value: s.value }))
        : DEFAULT_HERO.stats,
  };
}

export interface AboutContentData {
  history: PortableTextBlock[] | string;
  mission: string;
  vision: string;
  values: { title: string; description: string }[];
}

export async function getAboutContent(): Promise<AboutContentData> {
  if (!sanityClient) return DEFAULT_ABOUT;

  const doc = await sanityClient.fetch(aboutContentQuery).catch(() => null);
  if (!doc) return DEFAULT_ABOUT;

  return {
    history: doc.history ?? DEFAULT_ABOUT.history,
    mission: doc.mission ?? DEFAULT_ABOUT.mission,
    vision: doc.vision ?? DEFAULT_ABOUT.vision,
    values: doc.values && doc.values.length > 0 ? doc.values : DEFAULT_ABOUT.values,
  };
}

export async function getContactInfo() {
  if (!sanityClient) return DEFAULT_CONTACT;

  const doc = await sanityClient.fetch(contactInfoQuery).catch(() => null);
  if (!doc) return DEFAULT_CONTACT;

  return {
    companyName: doc.companyName ?? DEFAULT_CONTACT.companyName,
    phone: doc.phone ?? DEFAULT_CONTACT.phone,
    phoneHref: doc.phone ? `+${doc.phone.replace(/[^0-9]/g, "")}` : DEFAULT_CONTACT.phoneHref,
    whatsappNumber: doc.whatsappNumber ?? DEFAULT_CONTACT.whatsappNumber,
    email: doc.email ?? DEFAULT_CONTACT.email,
    address: doc.address ?? DEFAULT_CONTACT.address,
    googleProfileUrl: doc.googleProfileUrl ?? DEFAULT_CONTACT.googleProfileUrl,
    instagramUrl: doc.instagramUrl ?? DEFAULT_CONTACT.instagramUrl,
    facebookUrl: doc.facebookUrl ?? DEFAULT_CONTACT.facebookUrl,
  };
}

export async function getProjectsByStatus(status: ProjectStatus): Promise<ProjectCardData[]> {
  const docs = sanityClient ? await sanityClient.fetch(projectsByStatusQuery, { status }).catch(() => []) : [];
  const fromStudio: ProjectCardData[] = (docs ?? []).map(mapProjectToCard);
  const studioSlugs = new Set(fromStudio.map((p) => p.slug));
  const fromCode = STATIC_PROJECTS.filter((p) => p.status === status && !studioSlugs.has(p.slug)).sort(
    (a, b) => (b.completionYear ?? 0) - (a.completionYear ?? 0),
  );
  return [...fromStudio, ...fromCode];
}

export async function getProjectBySlug(slug: string): Promise<ProjectCardData | null> {
  const doc = sanityClient ? await sanityClient.fetch(projectBySlugQuery, { slug }).catch(() => null) : null;
  if (doc) return mapProjectToCard(doc);
  return STATIC_PROJECTS.find((p) => p.slug === slug) ?? null;
}

/** Every project slug (Studio + code), for static generation and the sitemap. */
export async function getAllProjectSlugs(): Promise<string[]> {
  const docs: { slug: string }[] = sanityClient ? await sanityClient.fetch(allProjectSlugsQuery).catch(() => []) : [];
  return Array.from(new Set([...(docs ?? []).map((d) => d.slug), ...STATIC_PROJECTS.map((p) => p.slug)]));
}

/** Project slugs with their last Studio edit time (sitemap lastmod). Code-only projects have no date. */
export async function getProjectSitemapEntries(): Promise<{ slug: string; updatedAt?: string }[]> {
  const docs: { slug: string; _updatedAt?: string }[] = sanityClient
    ? await sanityClient.fetch(allProjectSlugsQuery).catch(() => [])
    : [];
  const updatedAtBySlug = new Map((docs ?? []).map((d) => [d.slug, d._updatedAt]));
  const slugs = Array.from(new Set([...(docs ?? []).map((d) => d.slug), ...STATIC_PROJECTS.map((p) => p.slug)]));
  return slugs.map((slug) => ({ slug, updatedAt: updatedAtBySlug.get(slug) }));
}

export interface TestimonialData {
  _id: string;
  name: string;
  text: string;
  rating: number;
  project?: string;
  source?: "google" | "other";
}

/** Real Google reviews copied into code so they show even before they're entered in Studio. */
const STATIC_TESTIMONIALS: TestimonialData[] = [
  {
    _id: "static-google-eliz-turan",
    name: "Eliz T.",
    text: "Hacıosmanoğlu Yapı ile çalıştığımız için kendimizi gerçekten çok şanslı hissediyoruz. Zuhuratbaba'daki Mine Apartmanı'ndaki yeni evimizden çok memnunuz. Mimari tasarımları, kaliteli malzeme kullanımları ve işçilikleri gerçekten çok başarılı. Üstelik tüm bunları oldukça makul fiyatlarla sunuyorlar. Güvenilir, kaliteli ve işini özenle yapan bir inşaat firması arayan herkese gönül rahatlığıyla tavsiye ederim. Tüm ekibe teşekkürler!",
    rating: 5,
    project: "Mine Apt., Zuhuratbaba",
    source: "google",
  },
];

/** Real customer reviews: Studio entries first, then the static ones (deduplicated by reviewer name). */
export async function getTestimonials(): Promise<TestimonialData[]> {
  const docs: TestimonialData[] = sanityClient
    ? ((await sanityClient.fetch(testimonialsQuery).catch(() => [])) ?? [])
    : [];
  const firstName = (n: string) => (n.trim().split(/\s+/)[0] ?? "").toLocaleLowerCase("tr");
  const names = new Set(docs.map((d) => firstName(d.name)));
  const extra = STATIC_TESTIMONIALS.filter((t) => !names.has(firstName(t.name)));
  return [...docs, ...extra].slice(0, 6);
}

/**
 * Embed URL for the "all projects" Google My Maps map set in Studio (Site Ayarları), or null.
 * Accepts a My Maps viewer/edit link or a pasted <iframe> snippet — anything containing `mid=`.
 */
export async function getProjectsMapEmbedUrl(): Promise<string | null> {
  if (!sanityClient) return null;
  const url: string | null = await sanityClient.fetch(projectsMapQuery).catch(() => null);
  const mid = url?.match(/[?&]mid=([\w-]+)/)?.[1];
  return mid ? `https://www.google.com/maps/d/embed?mid=${mid}` : null;
}

interface RawPost {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: { asset?: { _ref?: string } };
  publishedAt?: string;
  _updatedAt?: string;
  body?: PortableTextBlock[];
}

function mapPost(raw: RawPost): PostData {
  let coverImageUrl = "/projects/defne-apt.jpg";
  if (raw.coverImage?.asset) {
    try {
      coverImageUrl = urlForImage(raw.coverImage).width(1600).height(900).fit("crop").url();
    } catch {
      // keep fallback cover
    }
  }
  return {
    id: raw._id,
    title: raw.title,
    slug: raw.slug,
    excerpt: raw.excerpt ?? "",
    coverImageUrl,
    publishedAt: raw.publishedAt ?? raw._updatedAt?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
    updatedAt: raw._updatedAt,
    body: raw.body ?? [],
  };
}

/** Blog posts from Studio merged with code-defined posts (Studio wins on the same slug), newest first. */
export async function getAllPosts(): Promise<PostData[]> {
  const docs: RawPost[] = sanityClient ? await sanityClient.fetch(allPostsQuery).catch(() => []) : [];
  const fromStudio = (docs ?? []).map(mapPost);
  const studioSlugs = new Set(fromStudio.map((p) => p.slug));
  return [...fromStudio, ...STATIC_POSTS.filter((p) => !studioSlugs.has(p.slug))].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export async function getPostBySlug(slug: string): Promise<PostData | null> {
  const doc: RawPost | null = sanityClient
    ? await sanityClient.fetch(postBySlugQuery, { slug }).catch(() => null)
    : null;
  if (doc) return mapPost(doc);
  return STATIC_POSTS.find((p) => p.slug === slug) ?? null;
}
