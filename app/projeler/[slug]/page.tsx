import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { RichText } from "@/components/ui/RichText";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Footer } from "@/components/layout/Footer";
import { LocationCard } from "@/components/ui/LocationCard";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { FaqList } from "@/components/sections/FaqList";
import { getAllProjectSlugs, getContactInfo, getProjectBySlug } from "@/lib/sanity/content";
import Link from "next/link";
import { Phone } from "lucide-react";
import { COMPLETED_WORKS, ONGOING_WORKS } from "@/lib/data/trackRecord";

const ZUHURATBABA_SLUG = "bakirkoy-zuhuratbaba-cad-dort-yol-kosesi";
const linkClass = "font-medium text-gold-dark underline underline-offset-4";

async function ZuhuratbabaSection() {
  const contact = await getContactInfo();
  const completedHere = COMPLETED_WORKS.filter((w) => w.neighborhood === "Zuhuratbaba Mah.").length;
  const ongoingHere = ONGOING_WORKS.filter((w) => w.neighborhood === "Zuhuratbaba Mah.").length;
  return (
    <section className="mt-16 max-w-3xl">
      <SectionEyebrow>Mahalle</SectionEyebrow>
      <h2 className="font-display text-display-md text-ink">Zuhuratbaba&apos;da kentsel dönüşüm ve projelerimiz</h2>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-inkMuted">
        <p>
          Zuhuratbaba (aramalarda sık sık &quot;Zuhurat Baba&quot; diye ayrı da yazılır), Bakırköy&apos;de en çok bina
          teslim ettiğimiz mahalledir. Zuhuratbaba Caddesi&apos;ndeki bu dört yol köşesi projemiz de mahalledeki
          işlerimizden biri; inşaatı devam ediyor.
        </p>
        <p>
          Resmi ada / parsel kayıtlarına göre son 10 yılda Zuhuratbaba Mahallesi&apos;nde iskanını alarak teslim
          ettiğimiz {completedHere} bina bulunuyor; mahallede {ongoingHere} projemizin de ruhsat işlemleri sürüyor.
          Bunlardan bazılarını yerinde görebilirsiniz: Yeni İncirli Yolu No:23&apos;teki{" "}
          <Link href="/projeler/bakirkoy-yeni-incirli-yolu-no-23-mine-apt" className={linkClass}>
            Mine Apartmanı
          </Link>{" "}
          2020&apos;de, Zümrütbahçe Sokak No:11&apos;deki{" "}
          <Link href="/projeler/bakirkoy-zumrutbahce-sk-no-11-mine-apt" className={linkClass}>
            Mine Apartmanı
          </Link>{" "}
          ise 2023&apos;te hak sahiplerine teslim edildi.
        </p>
        <p>
          Zuhuratbaba&apos;da binanız için kentsel dönüşümü düşünüyorsanız, tamamlanan ve devam eden tüm işlerimizi{" "}
          <Link href="/projeler" className={linkClass}>
            Projeler
          </Link>{" "}
          sayfasında inceleyebilir,{" "}
          <Link href="/iletisim" className={linkClass}>
            iletişim
          </Link>{" "}
          sayfasından ya da telefonla bize ulaşabilirsiniz.
        </p>
      </div>
      <Button href={`tel:${contact.phoneHref}`} className="mt-6">
        <Phone size={16} /> Hemen arayın: {contact.phone}
      </Button>
    </section>
  );
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.title} — ${project.district} kentsel dönüşüm projesi${
      project.status === "completed" ? " (tamamlandı)" : ""
    }. Hacıosmanoğlu Yapı`,
    alternates: { canonical: `/projeler/${project.slug}` },
    openGraph: { images: [project.heroImageUrl] },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  // Without an exact address, the map centres on the district.
  const projectAddress = project.address || `${project.district}, İstanbul`;

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs
          items={[
            { label: "Ana Sayfa", href: "/" },
            { label: "Projeler", href: "/projeler" },
            { label: project.title },
          ]}
        />
        <span
          className={`mt-4 inline-block rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-obsidian ${
            project.status === "ongoing" ? "bg-gold/90" : "bg-canvasAlt"
          }`}
        >
          {project.status === "ongoing" ? "Devam Ediyor" : "Tamamlandı"}
        </span>

        <h1 className="mt-3 font-display text-display-lg text-ink">{project.title}</h1>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-inkMuted">
          <MapPin size={14} /> {project.district}
          {project.status === "completed" && project.completionYear && <> · {project.completionYear} teslim</>}
        </p>

        <div className="mt-8">
          <ProjectGallery images={[project.heroImageUrl, ...project.galleryUrls]} alt={project.title} />
        </div>

        {project.status === "ongoing" && project.progressPercentage !== undefined && (
          <div className="mt-6 max-w-sm">
            <ProgressBar value={project.progressPercentage} />
            <p className="mt-1.5 font-mono text-xs text-gold-dark">%{project.progressPercentage} tamamlandı</p>
          </div>
        )}

        <div className="mt-6 max-w-2xl">
          <RichText value={project.description} />
        </div>

        <Button href="/iletisim" className="mt-8">
          Bu Proje İçin Bilgi Al
        </Button>

        <div className="mt-16">
          <SectionEyebrow>Konum</SectionEyebrow>
          <h2 className="font-display text-display-md text-ink">Proje nerede?</h2>
          <LocationCard
            name={project.title}
            address={projectAddress}
            directionsUrl={
              project.mapsUrl ??
              `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(projectAddress)}`
            }
            className="mt-8 max-w-5xl"
          />
        </div>

        {project.slug === ZUHURATBABA_SLUG && <ZuhuratbabaSection />}

        <ProcessStepsSection className="mt-16 max-w-5xl" />

        <FaqList
          questions={["Kat karşılığı ile nakit anlaşma arasındaki fark nedir?", "İnşaat süresince nasıl bilgilendirileceğim?"]}
          className="mt-16 max-w-3xl"
        />
      </div>
      <Footer />
    </div>
  );
}
