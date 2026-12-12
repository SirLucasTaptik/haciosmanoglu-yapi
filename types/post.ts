import type { PortableTextBlock } from "sanity";

export interface PostData {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string;
  publishedAt: string; // ISO date
  updatedAt?: string;
  body: PortableTextBlock[];
}
