import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { getAllPosts } from "@/lib/sanity/content";
import { formatDateTr } from "@/lib/formatDate";

export const metadata: Metadata = {
  title: "Blog — Kentsel Dönüşüm Yazıları",
  description:
    "Kentsel dönüşüm, riskli yapı tespiti, kat karşılığı sözleşmeler ve devlet destekleri hakkında Hacıosmanoğlu Yapı'dan güncel yazılar.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const [first, ...rest] = posts;

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Blog" }]} />
        <div className="mt-6 max-w-2xl">
          <SectionEyebrow>Blog</SectionEyebrow>
          <h1 className="font-display text-display-lg text-ink">Kentsel dönüşüm yazıları.</h1>
          <p className="mt-4 text-base leading-relaxed text-inkMuted">
            Süreç, mevzuat ve sözleşmeler hakkında bilmeniz gerekenleri sade bir dille anlatıyoruz.
          </p>
        </div>

        {first && (
          <Link
            href={`/blog/${first.slug}`}
            className="group mt-12 grid grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
              <Image
                src={first.coverImageUrl}
                alt={first.title}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="font-mono text-xs text-gold">{formatDateTr(first.publishedAt)}</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-ink group-hover:text-gold-dark md:text-3xl">
                {first.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-inkMuted">{first.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">
                Yazıyı okuyun <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={post.coverImageUrl}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs text-gold">{formatDateTr(post.publishedAt)}</p>
                  <h2 className="mt-2 text-lg font-semibold leading-snug text-ink group-hover:text-gold-dark">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-inkMuted">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
