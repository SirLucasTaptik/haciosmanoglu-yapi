import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectCardData } from "@/types/project";
import { ScrollCarousel } from "@/components/ui/ScrollCarousel";

/** Homepage showcase: large photo cards in a swipeable row (scroll-snap), newest/ongoing first. */
export function FeaturedProjects({ projects }: { projects: ProjectCardData[] }) {
  if (projects.length === 0) return null;

  return (
    <div>
      <div className="container-page">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">Projelerimiz</p>
        <div className="flex items-center justify-between gap-6">
          <h2 className="font-display text-display-md text-ink">İmzamızı taşıyan binalar.</h2>
          <Link
            href="/projeler"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-gold hover:underline sm:inline-flex"
          >
            Tüm projeler <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <ScrollCarousel className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 sm:scroll-px-10 sm:px-10 lg:scroll-px-[max(4rem,calc((100%-1440px)/2+4rem))] lg:px-[max(4rem,calc((100%-1440px)/2+4rem))]">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projeler/${project.slug}`}
            className="group relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-obsidian sm:w-[46%] lg:w-[31%]"
          >
            <Image
              src={project.heroImageUrl}
              alt={project.title}
              width={800}
              height={1000}
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 31vw"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span
              className={`absolute left-4 top-4 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-obsidian ${
                project.status === "ongoing" ? "bg-gold/90" : "bg-white/90"
              }`}
            >
              {project.status === "ongoing" ? "Devam Ediyor" : "Tamamlandı"}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-xl font-bold leading-tight tracking-tight text-porcelain">
                {project.title}
              </p>
              <p className="mt-1 text-xs text-porcelain/75">
                {project.district}
                {project.status === "completed" && project.completionYear ? ` · ${project.completionYear}` : ""}
              </p>
            </div>
          </Link>
        ))}
      </ScrollCarousel>

      <div className="container-page mt-6 sm:hidden">
        <Link href="/projeler" className="inline-flex items-center gap-2 text-sm font-semibold text-gold">
          Tüm projeler <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
