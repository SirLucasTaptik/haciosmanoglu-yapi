import type { Metadata } from "next";
import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { RichText } from "@/components/ui/RichText";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { getAboutContent } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "1984'ten bu yana iki nesildir kentsel dönüşüm yapan Hacıosmanoğlu Yapı'nın hikayesi, kurucuları, misyonu ve değerleri.",
  alternates: { canonical: "/hakkimizda" },
};

const FOUNDERS = [
  {
    name: "İrfan Cem Hacıosmanoğlu",
    role: "Kurucu",
    note: "1984'ten bu yana etik ve dürüstlükten ödün vermeyen anlayışıyla firmamızın temellerini attı.",
    imageUrl: "/team/irfan-cem-haciosmanoglu.jpg",
  },
  {
    name: "Ömer Faruk Hacıosmanoğlu",
    role: "2. Nesil · Yönetici",
    note: "Yenilikçi ve vizyoner atılımlarıyla bu köklü mirası bugüne ve geleceğe taşıyor.",
    imageUrl: "/team/omer-faruk-haciosmanoglu.jpg",
  },
];

const MILESTONES = [
  { year: "1984", title: "Kuruluş", text: "İrfan Cem Hacıosmanoğlu, Hacıosmanoğlu Yapı'yı kurdu." },
  {
    year: "1984 – 2010",
    title: "Bağcılar · Güneşli · Güngören",
    text: "Bağcılar, Güneşli ve Güngören bölgelerinde kentsel dönüşüm projeleri.",
  },
  {
    year: "2010'dan bugüne",
    title: "Bakırköy",
    text: "Bakırköy bölgesinde kentsel dönüşüm projeleri.",
  },
  { year: "2026", title: "Muğla · Bodrum", text: "Muğla Bodrum bölgesinde yeni projeler." },
  {
    year: "Bugün",
    title: "İki nesil birlikte",
    text: "1. nesil İrfan Cem Hacıosmanoğlu ve 2. nesil Ömer Faruk Hacıosmanoğlu birlikte çalışıyor.",
  },
];

export default async function AboutPage() {
  const about = await getAboutContent();
  const historyIsRichText = Array.isArray(about.history);

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Hakkımızda" }]} />
        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
          <div className="max-w-2xl">
            <SectionEyebrow>Hakkımızda</SectionEyebrow>
            <h1 className="font-display text-display-lg text-ink">Hikayemiz.</h1>
            <div className="mt-6">
              {historyIsRichText ? (
                <RichText value={about.history as never} />
              ) : (
                <div className="space-y-4">
                  {(about.history as string).split("\n\n").map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-inkMuted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:pt-24">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">İki nesil, tek imza</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {FOUNDERS.map((f) => (
                <figure key={f.name} className="overflow-hidden rounded-2xl bg-canvasAlt">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={f.imageUrl}
                      alt={f.name}
                      width={800}
                      height={1000}
                      sizes="(min-width: 1024px) 280px, 50vw"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{f.role}</p>
                    <p className="mt-1 font-semibold leading-snug text-ink">{f.name}</p>
                    <p className="mt-1.5 hidden text-xs leading-relaxed text-inkMuted sm:block">{f.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <h2 className="mt-16 font-display text-display-md text-ink">1984&apos;ten bugüne.</h2>
        <ol className="relative mt-8 grid grid-cols-1 gap-8 border-l border-gold/40 pl-6 md:grid-cols-5 md:gap-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
          {MILESTONES.map((m) => (
            <li key={m.year} className="relative">
              <span
                aria-hidden
                className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-canvas md:-top-[37px] md:left-0"
              />
              <p className="font-mono text-sm tracking-wider text-gold">{m.year}</p>
              <p className="mt-1 font-semibold text-ink">{m.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-inkMuted">{m.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-canvasAlt p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Misyon</p>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted">{about.mission}</p>
          </div>
          <div className="rounded-3xl bg-canvasAlt p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Vizyon</p>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted">{about.vision}</p>
          </div>
        </div>

        <h2 className="mt-16 font-display text-display-md text-ink">Değerlerimiz.</h2>
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {about.values.map((v) => (
            <div key={v.title}>
              <p className="font-semibold text-gold">{v.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-inkMuted">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
