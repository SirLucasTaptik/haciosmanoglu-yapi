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
import { getProjectsByStatus, getProjectsMapEmbedUrl } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Hacıosmanoğlu Yapı'nın Bakırköy'de tamamlanan ve devam eden kentsel dönüşüm projeleri: Zuhuratbaba, İncirli, Kubilay ve Zümrütbahçe'deki binalarımız.",
  alternates: { canonical: "/projeler" },
};

const FILTERS = [
  { id: "completed", label: "Tamamlanan" },
  { id: "ongoing", label: "Devam Eden" },
] as const;

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status: statusParam } = await searchParams;
  // Tamamlanan projeler varsayılan olarak açılır.
  const status = statusParam === "ongoing" ? "ongoing" : "completed";
  const [projects, projectsMapUrl] = await Promise.all([getProjectsByStatus(status), getProjectsMapEmbedUrl()]);

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Projeler" }]} />
        <div className="mt-6">
          <SectionEyebrow>Projeler</SectionEyebrow>
          <h1 className="font-display text-display-lg text-ink">Projelerimiz.</h1>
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
