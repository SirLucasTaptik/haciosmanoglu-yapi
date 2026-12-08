import type { Metadata } from "next";
import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { RichText } from "@/components/ui/RichText";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { getAboutContent } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Hacıosmanoğlu Yapı'nın hikayesi, misyonu, vizyonu ve değerleri.",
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

export default async function AboutPage() {
  const about = await getAboutContent();
  const historyIsRichText = Array.isArray(about.history);

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Hakkımızda" }]} />
        <div className="mt-6 max-w-2xl">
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

        <h2 className="mt-16 font-display text-display-md text-ink">İki nesil, tek imza.</h2>
        <div className="mt-8 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {FOUNDERS.map((f) => (
            <figure key={f.name} className="overflow-hidden rounded-3xl bg-canvasAlt">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={f.imageUrl}
                  alt={f.name}
                  fill
                  sizes="(min-width: 640px) 450px, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{f.role}</p>
                <p className="mt-2 font-display text-2xl text-ink">{f.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-inkMuted">{f.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>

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
