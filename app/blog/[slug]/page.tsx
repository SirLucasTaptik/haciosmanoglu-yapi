import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import { Footer } from "@/components/layout/Footer";
import { getAllPosts, getPostBySlug } from "@/lib/sanity/content";
import { formatDateTr } from "@/lib/formatDate";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: [post.coverImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const others = (await getAllPosts()).filter((p) => p.slug !== post.slug).slice(0, 2);
  const url = `${siteUrl}/blog/${post.slug}`;
  const image = post.coverImageUrl.startsWith("http") ? post.coverImageUrl : `${siteUrl}${post.coverImageUrl}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      inLanguage: "tr-TR",
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "Hacıosmanoğlu Yapı", url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: "Hacıosmanoğlu Yapı",
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.jpeg` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <div className="bg-canvas">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[{ label: "Ana Sayfa", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
          />
          <p className="mt-6 font-mono text-xs text-gold">
            <time dateTime={post.publishedAt}>{formatDateTr(post.publishedAt)}</time> · Hacıosmanoğlu Yapı
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-inkMuted">{post.excerpt}</p>
        </div>

        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-3xl">
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <RichText value={post.body} />

          <div className="mt-12 rounded-3xl bg-obsidian p-8 text-porcelain md:p-10">
            <p className="font-display text-2xl font-bold tracking-tight">Binanız için ücretsiz keşif isteyin</p>
            <p className="mt-2 text-sm leading-relaxed text-porcelain/70">
              1984&apos;ten bu yana kentsel dönüşüm yapıyoruz. Binanızın durumunu ve seçeneklerinizi birlikte
              değerlendirelim.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/iletisim">İletişime Geçin</Button>
              <Button href="/bakirkoy-kentsel-donusum-rehberi" variant="outline">
                Bakırköy Kentsel Dönüşüm Rehberi
              </Button>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-inkMuted/80">
            Bu yazı genel bilgilendirme amaçlıdır ve hukuki ya da teknik danışmanlık yerine geçmez. Mevzuat değişebilir;
            güncel bilgi için ilgili resmi kurumlara ve bir avukata başvurunuz.
          </p>
        </div>

        {others.length > 0 && (
          <div className="mx-auto mt-16 max-w-3xl border-t border-black/8 pt-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Diğer yazılar</p>
            <ul className="mt-4 space-y-3">
              {others.map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group inline-flex items-start gap-2 font-semibold text-ink">
                    <ArrowRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <span className="group-hover:text-gold-dark">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
      <Footer />
    </div>
  );
}
