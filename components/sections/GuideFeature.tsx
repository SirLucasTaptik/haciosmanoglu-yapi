import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const GUIDE = "/bakirkoy-kentsel-donusum-rehberi";

const TOPICS = [
  { id: "surec", label: "Süreç adım adım" },
  { id: "devlet-destekleri", label: "Devlet destekleri ve kira yardımı" },
  { id: "firma-secimi", label: "Firma seçimi" },
  { id: "belediye", label: "Bakırköy Kentsel Dönüşüm Müdürlüğü" },
  { id: "hukuki-surec", label: "Hukuki süreç" },
  { id: "sss", label: "Sıkça sorulan sorular" },
];

/** Homepage feature card that promotes the Bakırköy urban renewal guide. */
export function GuideFeature() {
  return (
    <div className="container-page">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Link href={GUIDE} className="group relative block aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]">
          <Image
            src="/projects/defne-apt.jpg"
            alt="Bakırköy'de Hacıosmanoğlu Yapı tarafından yenilenen bina"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-obsidian">
            <BookOpen size={14} /> Ücretsiz rehber
          </span>
        </Link>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold">Rehber</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
            <Link href={GUIDE} className="hover:text-gold-dark">
              Bakırköy Kentsel Dönüşüm Rehberi
            </Link>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-inkMuted">
            Riskli yapı tespitinden devlet desteklerine, müteahhit seçiminden resmi başvurulara kadar Bakırköy&apos;de
            kentsel dönüşüm hakkında bilmeniz gereken her şey tek sayfada.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <li key={t.id}>
                <Link
                  href={`${GUIDE}#${t.id}`}
                  className="inline-block rounded-full bg-canvasAlt px-3.5 py-1.5 text-sm text-ink transition-colors hover:bg-gold/15 hover:text-gold-dark"
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={GUIDE}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-sm font-semibold text-porcelain transition-colors hover:bg-gold hover:text-obsidian"
          >
            Rehberi okuyun <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
