import type { Metadata } from "next";
import Link from "next/link";
import { clsx } from "clsx";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { FaqList } from "@/components/sections/FaqList";
import { TrackRecordSection } from "@/components/sections/TrackRecordSection";
import { getContactInfo, getProjectsByStatus, getProjectsMapEmbedUrl } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Hacıosmanoğlu Yapı'nın Bakırköy'de tamamlanan ve devam eden kentsel dönüşüm projeleri: Zuhuratbaba, İncirli, Kubilay ve Zümrütbahçe'deki binalarımız.",
  alternates: { canonical: "/projeler" },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FILTERS = [
  { id: "completed", label: "Tamamlanan" },
  { id: "ongoing", label: "Devam Eden" },
] as const;

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status: statusParam } = await searchParams;
  // Tamamlanan projeler varsayılan olarak açılır.
  const status = statusParam === "ongoing" ? "ongoing" : "completed";
  const [projects, projectsMapUrl, contact] = await Promise.all([
    getProjectsByStatus(status),
    getProjectsMapEmbedUrl(),
    getContactInfo(),
  ]);

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Projeler" }]} />
        <div className="mt-6">
          <SectionEyebrow>Projeler</SectionEyebrow>
          <h1 className="font-display text-display-lg text-ink">Projelerimizden örnekler.</h1>
          <p className="mt-4 max-w-2xl text-inkMuted">
            Burada fotoğrafı bulunan projelerimizden bir seçki yer alıyor. Son 10 yılda tamamladığımız ve devam eden tüm
            işlerin listesini{" "}
            <a href="#son-10-yil" className={linkClass}>
              aşağıda
            </a>{" "}
            bulabilirsiniz.
          </p>
        </div>

        <div className="mt-8 flex gap-2">
          {FILTERS.map((f) => (
            <Link
              key={f.id}
              href={`/projeler?status=${f.id}`}
              className={clsx(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                status === f.id
                  ? "bg-gold text-obsidian"
                  : "border border-black/10 text-inkMuted hover:border-gold/50 hover:text-ink",
              )}
            >
              {f.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} priority={i < 3} />
          ))}
        </div>

        {projects.length === 0 && (
          <p className="mt-10 text-sm text-inkMuted">
            Bu kategoride henüz proje bulunmuyor. Projeler, Sanity Studio&apos;dan (
            <Link href="/studio" className="text-gold underline">
              /studio
            </Link>
            ) eklendikçe burada görünecek.
          </p>
        )}

        <section id="referans-projeler" className="mt-20 max-w-3xl">
          <SectionEyebrow>Referanslar</SectionEyebrow>
          <h2 className="font-display text-display-md text-ink">Referans projelerimiz.</h2>
          <div className="mt-6 space-y-4 text-inkMuted">
            <p>
              Kentsel dönüşümde bir müteahhitle anlaşmadan önce firmanın referans projelerine bakmak, en sağlıklı
              karar yollarından biridir. Bu sayfadaki binalar bizim referanslarımızdır: her biri Bakırköy ve
              İstanbul&apos;da hak sahipleriyle birlikte yürüttüğümüz, adresi belli gerçek işlerdir.
            </p>
            <p>
              Örneğin{" "}
              <Link href="/projeler/bakirkoy-yeni-incirli-yolu-no-23-mine-apt" className={linkClass}>
                Yeni İncirli Yolu No:23 Mine Apartmanı
              </Link>{" "}
              2020&apos;de,{" "}
              <Link href="/projeler/bakirkoy-incirli-cad-no-16-defne-apt" className={linkClass}>
                İncirli Caddesi No:16 Defne Apartmanı
              </Link>{" "}
              ise 2023&apos;te tamamlanarak hak sahiplerine teslim edildi.{" "}
              <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                Zuhuratbaba Caddesi dört yol köşesindeki
              </Link>{" "}
              binamızın inşaatı ise sürüyor. Aşağıdaki listede, son 10 yılda iskanını alarak teslim ettiğimiz binaları
              mahalle, ada / parsel ve iskan tarihiyle; ruhsat aşamasındaki işlerimizi de güncel durumlarıyla
              görebilirsiniz.
            </p>
            <p>
              Referanslarımızı değerlendirirken binaları yerinde görmenizi ve aklınıza takılanları doğrudan bize
              sormanızı öneririz. Binanız için ücretsiz keşif ve bilgi almak için{" "}
              <a href={`tel:${contact.phoneHref}`} className={linkClass}>
                hemen arayın ({contact.phone})
              </a>{" "}
              ya da{" "}
              <Link href="/iletisim" className={linkClass}>
                iletişim
              </Link>{" "}
              sayfamızdan bize ulaşın.
            </p>
          </div>
        </section>

        <TrackRecordSection className="mt-20" />

        {projectsMapUrl && (
          <div className="mt-16">
            <SectionEyebrow>Harita</SectionEyebrow>
            <h2 className="font-display text-display-md text-ink">Projelerimiz haritada.</h2>
            <iframe
              title="Hacıosmanoğlu Yapı projeler haritası"
              src={projectsMapUrl}
              className="mt-8 h-[420px] w-full rounded-3xl bg-white shadow-sm md:h-[520px]"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        )}

        <ProcessStepsSection className="mt-16" />

        <FaqList
          questions={["İnşaat süresince nasıl bilgilendirileceğim?", "Süreç ne kadar sürer?"]}
          className="mt-16 max-w-3xl"
        />
      </div>
      <Footer />
    </div>
  );
}
