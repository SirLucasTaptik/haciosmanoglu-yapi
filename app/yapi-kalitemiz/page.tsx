import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Footer } from "@/components/layout/Footer";
import {
  BRAND_SHOWCASE,
  OPTIONS_NOTE,
  QUALITY_SECTIONS,
  STRUCTURAL_FIGURES,
  STRUCTURAL_WATERPROOFING,
  type QualitySection,
  type SpecItem,
} from "@/lib/data/buildQuality";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/yapi-kalitemiz";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Yapı Kalitemiz ve İnşaat Standartlarımız | Hacıosmanoğlu Yapı";
const DESCRIPTION =
  "Hacıosmanoğlu Yapı'nın beton kalitesi, su ve ısı yalıtımı, dış cephe sistemleri, seramik, mutfak, banyo ve tercih edilen yapı malzemelerini keşfedin.";
const HERO_IMAGE = "/projects/zuhuratbaba-cad-kose.jpg";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Hacıosmanoğlu Yapı",
    "inşaat malzeme kalitesi",
    "yapı kalitesi",
    "beton kalitesi",
    "ısı ve su yalıtımı",
    "dış cephe kaplama",
    "birinci sınıf seramik",
    "konut yapı standartları",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: HERO_IMAGE, alt: "Hacıosmanoğlu Yapı tarafından inşa edilen bina cephesi, Bakırköy" }],
  },
};

const NAV = [
  { id: "tasiyici-sistem", label: "Taşıyıcı sistem" },
  ...QUALITY_SECTIONS.map((s) => ({ id: s.id, label: s.nav })),
  { id: "markalar", label: "Markalar" },
];

function Brands({ item }: { item: SpecItem }) {
  if (!item.brands?.length) return null;
  return (
    <span className="mt-2 flex flex-wrap items-center gap-1.5">
      {item.alternatives && (
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-gold-dark">Seçenekler:</span>
      )}
      {item.brands.map((brand, i) => (
        <span key={brand} className="flex items-center gap-1.5">
          {i > 0 && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-inkMuted">
              {item.alternatives ? "veya" : "·"}
            </span>
          )}
          <span className="rounded-full border border-black/10 bg-canvas px-3 py-1 text-xs font-semibold tracking-wide text-ink">
            {brand}
          </span>
        </span>
      ))}
    </span>
  );
}

function SpecSection({ section, index, alt }: { section: QualitySection; index: number; alt: boolean }) {
  return (
    <FadeInSection className={alt ? "bg-canvasAlt py-20 md:py-28" : "bg-canvas py-20 md:py-28"}>
      <div id={section.id} className="container-page scroll-mt-40">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <SectionEyebrow>
              {String(index).padStart(2, "0")} · {section.eyebrow}
            </SectionEyebrow>
            <h2 className="font-display text-display-md text-ink">{section.title}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-inkMuted md:text-lg">{section.intro}</p>
            {section.image && (
              <div className="relative mt-8 aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-canvasAlt">
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  fill
                  sizes="(min-width: 1024px) 28rem, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div className="space-y-5">
            {section.groups.map((group) => (
              <div key={group.title} className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark">{group.title}</h3>
                <dl className="mt-4 divide-y divide-black/5">
                  {group.items.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1 py-4 first:pt-2 last:pb-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
                    >
                      <dt className="text-sm text-inkMuted">{item.label}</dt>
                      <dd className="text-[15px] font-medium leading-relaxed text-ink">
                        {item.value && <span className="block">{item.value}</span>}
                        <Brands item={item} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {section.note && <p className="px-2 text-xs text-inkMuted">{section.note}</p>}
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

export default async function BuildQualityPage() {
  const contact = await getContactInfo();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Yapı Kalitemiz",
    headline: "Yapı Kalitemiz ve İnşaat Standartlarımız",
    description: DESCRIPTION,
    url: `${siteUrl}${PATH}`,
    inLanguage: "tr-TR",
    primaryImageOfPage: `${siteUrl}${HERO_IMAGE}`,
    isPartOf: { "@type": "WebSite", name: "Hacıosmanoğlu Yapı", url: siteUrl },
    about: { "@type": "Organization", name: "Hacıosmanoğlu Yapı", url: siteUrl },
  };

  return (
    <div className="bg-canvas">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative flex min-h-[78vh] flex-col justify-end overflow-hidden bg-obsidian md:min-h-[86vh]">
        <Image
          src={HERO_IMAGE}
          alt="Hacıosmanoğlu Yapı'nın Bakırköy Zuhuratbaba'da inşa ettiği köşe binanın cephesi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0.5) 45%, rgba(10,10,10,0.1) 75%), linear-gradient(180deg, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.1) 35%, rgba(10,10,10,0.6) 75%, rgba(10,10,10,0.92) 100%)",
          }}
        />
        <div className="container-page relative z-10 pb-14 pt-24 md:pb-20">
          <Breadcrumbs tone="dark" items={[{ label: "Ana Sayfa", href: "/" }, { label: "Yapı Kalitemiz" }]} />
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-gold-light">Yapı Kalitemiz</p>
          <h1 className="mt-4 max-w-4xl font-display text-display-lg text-porcelain">Kalite, Temelden Başlar.</h1>
          <p className="mt-5 max-w-2xl text-xl font-medium text-porcelain/90 md:text-2xl">
            Her detayında güven, her malzemesinde özen.
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-porcelain/75">
            1984&apos;ten bu yana Hacıosmanoğlu Yapı olarak kaliteyi bir bütün olarak ele alıyoruz: taşıyıcı sistemdeki
            beton sınıfından su ve ısı yalıtımına, cephe kaplamasından mutfak menteşesine kadar her katmanı aynı
            titizlikle planlıyor ve uyguluyoruz. Bu sayfada projelerimizde uyguladığımız yapı standartlarını ve tercih
            ettiğimiz malzemeleri bulabilirsiniz. Markalar seçeneklerdir ve projeye göre değişir; özel talepler
            anlaşmaya bağlı olarak uygulanabilir.
          </p>
          <Link
            href="/projeler"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-porcelain transition-colors hover:text-gold"
          >
            Projelerimizi Keşfedin <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Section navigation */}
      <nav
        aria-label="Sayfa bölümleri"
        className="sticky top-16 z-30 border-b border-black/5 bg-canvas/90 backdrop-blur-md"
      >
        <div className="container-page no-scrollbar flex gap-2 overflow-x-auto py-3">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-inkMuted transition-colors hover:border-gold hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Options note */}
      <div className="container-page pt-8">
        <p className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-white px-5 py-4 text-sm leading-relaxed text-ink">
          <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-dark" />
          <span>{OPTIONS_NOTE}</span>
        </p>
      </div>

      {/* Structural quality */}
      <FadeInSection className="mt-8 bg-obsidian py-20 text-porcelain md:py-28">
        <div id="tasiyici-sistem" className="container-page scroll-mt-40">
          <div className="max-w-3xl">
            <SectionEyebrow>01 · Taşıyıcı sistem</SectionEyebrow>
            <h2 className="font-display text-display-md">Sağlam Yapı, Güvenli Gelecek.</h2>
            <p className="mt-5 text-base leading-relaxed text-porcelain/70 md:text-lg">
              Bir binanın ömrü, görünmeyen katmanlarında belirlenir. Beton sınıfını her projede statik proje ve
              mühendislik gereksinimlerine göre belirliyor; yaklaşım olarak en az C35 sınıfı beton tercih ediyoruz.
              Temelden duvarlara kadar her katman, binayı uzun yıllar taşıyacak şekilde planlanır.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 border-t border-white/10 md:grid-cols-3">
            {STRUCTURAL_FIGURES.map((f, i) => (
              <div
                key={f.label}
                className={`py-8 md:px-8 md:py-10 ${i > 0 ? "border-t border-white/10 md:border-l md:border-t-0" : "md:pl-0"}`}
              >
                <p className="font-display text-5xl font-bold tracking-tight text-gold md:text-6xl">{f.figure}</p>
                <h3 className="mt-4 font-semibold">{f.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-porcelain/65">{f.detail}</p>
                {i === 0 && (
                  <div className="mt-6 rounded-2xl border border-gold/25 bg-white/[0.04] p-5">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">C35 beton nedir?</h4>
                    <p className="mt-3 text-sm leading-relaxed text-porcelain/75">
                      Beton sınıfı, betonun 28 günlük basınç dayanımını gösterir. TS EN 206 standardında{" "}
                      <strong className="font-semibold text-porcelain">C35/45</strong> olarak tanımlanan bu sınıfta
                      beton, silindir numunede en az <strong className="font-semibold text-porcelain">35 MPa</strong>,
                      küp numunede en az <strong className="font-semibold text-porcelain">45 MPa</strong> karakteristik
                      basınç dayanımına sahiptir.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-porcelain/75">
                      Türkiye Bina Deprem Yönetmeliği, deprem etkisini karşılayan betonarme elemanlarda en az{" "}
                      <strong className="font-semibold text-porcelain">C25</strong> sınıfı beton kullanılmasını şart
                      koşar. C35, bu asgari sınıfın iki sınıf üzerindedir (C25/30 → C30/37 → C35/45).
                    </p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-porcelain/50">
                      Kaynaklar: TS EN 206 Beton — Özellik, performans, imalat ve uygunluk (Türk Standardları
                      Enstitüsü); Türkiye Bina Deprem Yönetmeliği (Resmî Gazete, 18 Mart 2018, Sayı 30364).
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Su yalıtımı</h3>
            <dl className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              {STRUCTURAL_WATERPROOFING.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm text-porcelain/60">{item.label}</dt>
                  <dd className="mt-1 font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </FadeInSection>

      {QUALITY_SECTIONS.map((section, i) => (
        <SpecSection key={section.id} section={section} index={i + 2} alt={i % 2 === 0} />
      ))}

      {/* Brand showcase */}
      <FadeInSection className="bg-canvasAlt py-20 md:py-28">
        <div id="markalar" className="container-page scroll-mt-40">
          <div className="max-w-3xl">
            <SectionEyebrow>Markalar</SectionEyebrow>
            <h2 className="font-display text-display-md text-ink">Çalıştığımız markalar.</h2>
            <p className="mt-5 text-base leading-relaxed text-inkMuted md:text-lg">
              Projelerimizde seçenek olarak yer alan markalar. Aynı kategorideki markalar birbirinin alternatifidir;
              hangisinin kullanılacağı projeye göre değişir ve genellikle bunlardan biri kullanılır. Özel talepler
              anlaşmaya bağlı olarak uygulanabilir.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-black/5 sm:grid-cols-3 lg:grid-cols-5">
            {BRAND_SHOWCASE.map((brand) => {
              const inner = (
                <>
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
                      {brand.name}
                    </span>
                    {brand.url && (
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-inkMuted transition-colors group-hover:text-gold-dark"
                      />
                    )}
                  </span>
                  <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-inkMuted">
                    {brand.category}
                  </span>
                </>
              );
              return (
                <li key={brand.name} className="flex bg-white">
                  {brand.url ? (
                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${brand.name} resmi web sitesi (${brand.category}), yeni sekmede açılır`}
                      className="group flex min-h-[7.5rem] w-full flex-col justify-between p-5 transition-colors hover:bg-canvas"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex min-h-[7.5rem] w-full flex-col justify-between p-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-inkMuted">
            Marka adları ilgili firmalara aittir ve yalnızca kullanılan malzemeleri tanımlamak amacıyla yer almaktadır;
            bağlantılar markaların resmi web sitelerine gider. Bu sayfadaki malzeme ve markalar seçeneklerimizi
            gösterir; her projenin detayları yapılan anlaşmaya bağlı olarak belirlenir.
          </p>
        </div>
      </FadeInSection>

      {/* Konut inşaatı */}
      <FadeInSection className="bg-canvas py-20 md:py-28">
        <div id="konut-insaati" className="container-page scroll-mt-40">
          <div className="max-w-3xl">
            <SectionEyebrow>Konut inşaatı</SectionEyebrow>
            <h2 className="font-display text-display-md text-ink">Konut İnşaatında Kalite Anlayışımız</h2>
            <p className="mt-5 text-base leading-relaxed text-inkMuted md:text-lg">
              Konut inşaatı, bir ailenin uzun yıllar boyunca içinde yaşayacağı evin temelden çatıya kadar planlanıp
              inşa edilmesidir. Hacıosmanoğlu Yapı olarak 1984&apos;ten bu yana Bakırköy başta olmak üzere
              İstanbul&apos;da konut projeleri üretiyor; bu sayfada anlattığımız yapı standartlarını her projemizde aynı
              özenle uyguluyoruz.
            </p>
            <p className="mt-4 text-base leading-relaxed text-inkMuted md:text-lg">
              Projelerimizin büyük bölümü, kentsel dönüşüm kapsamında riskli yapıların yerine inşa edilen
              apartmanlardan oluşuyor. Son yıllarda Bakırköy&apos;ün Zuhuratbaba ve Kartaltepe mahalleleri ile
              Bağcılar&apos;ın Hürriyet ve Güneşli mahallelerinde tamamladığımız binalar iskân alarak hak sahiplerine
              teslim edildi.
            </p>
            <p className="mt-4 text-base leading-relaxed text-inkMuted md:text-lg">
              Bizimle yürüttüğünüz bir konut inşaatı; binanızın ve parselinizin incelenmesiyle başlar, anlaşma, ruhsat
              ve yıkım adımlarıyla ilerler, inşaat ve anahtar teslimiyle tamamlanır. Taşıyıcı sistemden yalıtıma,
              cepheden iç mekân malzemelerine kadar hangi standartları uyguladığımızı yukarıdaki bölümlerde
              bulabilirsiniz. Tamamlanan ve devam eden işlerimizi{" "}
              <Link href="/projeler" className="font-semibold text-ink underline-offset-4 hover:text-gold-dark hover:underline">
                Projeler
              </Link>{" "}
              sayfasında inceleyebilir, binanız için bilgi almak üzere bizi arayabilir ya da{" "}
              <Link href="/iletisim" className="font-semibold text-ink underline-offset-4 hover:text-gold-dark hover:underline">
                İletişim
              </Link>{" "}
              sayfasından ulaşabilirsiniz.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`tel:${contact.phoneHref}`}>
                Hemen Arayın <Phone size={16} />
              </Button>
              <Button href="/iletisim" variant="outline">
                İletişim Bilgileri <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* Closing CTA */}
      <FadeInSection className="bg-obsidian py-24 text-porcelain md:py-32">
        <div className="container-page text-center">
          <h2 className="mx-auto max-w-3xl font-display text-display-md">
            Kaliteli Yapılar, Güvenle Kurulan Yarınlar.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-porcelain/70 md:text-lg">
            Bizim için kalite yalnızca kullanılan malzemelerden ibaret değil; doğru planlama, titiz uygulama ve her
            aşamada gösterilen özenin bütünüdür.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/projeler">
              Projelerimizi Keşfedin <ArrowRight size={16} />
            </Button>
            <Button href="/iletisim" variant="outline">
              Bizimle İletişime Geçin <ArrowUpRight size={16} />
            </Button>
          </div>
          <p className="mx-auto mt-10 max-w-xl text-sm text-porcelain/55">
            Kentsel dönüşüm sürecini merak ediyorsanız{" "}
            <Link href="/bakirkoy-kentsel-donusum-rehberi" className="text-gold underline-offset-4 hover:underline">
              Bakırköy Kentsel Dönüşüm Rehberi
            </Link>
            &apos;ni okuyabilirsiniz.
          </p>
        </div>
      </FadeInSection>

      <Footer />
    </div>
  );
}
