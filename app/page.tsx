import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SkylineBars } from "@/components/ui/SkylineBars";
import { Button } from "@/components/ui/Button";
import { FadeInSection } from "@/components/ui/FadeInSection";
import { LocationCard } from "@/components/ui/LocationCard";
import { Footer } from "@/components/layout/Footer";
import { FaqSection } from "@/components/sections/FaqSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { HeroSlideshow, type HeroSlide } from "@/components/sections/HeroSlideshow";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { GuideFeature } from "@/components/sections/GuideFeature";
import { BakirkoyRenewalSection } from "@/components/sections/BakirkoyRenewalSection";
import { ShieldCheck, Clock3, Eye, Users, ShieldQuestion, ArrowRight, BookOpen } from "lucide-react";
import { WHY_US, PROCESS_STEPS } from "@/lib/data/staticContent";
import { getHomepageHero, getContactInfo, getTestimonials, getProjectsByStatus } from "@/lib/sanity/content";

const WHY_US_ICONS = [ShieldCheck, Clock3, Eye, Users] as const;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [hero, contact, testimonials, ongoing, completed] = await Promise.all([
    getHomepageHero(),
    getContactInfo(),
    getTestimonials(),
    getProjectsByStatus("ongoing"),
    getProjectsByStatus("completed"),
  ]);
  const projects = [...ongoing, ...completed];

  // A hero image uploaded in Studio (if any) leads; then the project photos.
  const heroSlides: HeroSlide[] = [
    ...(hero.backgroundImageUrl ? [{ imageUrl: hero.backgroundImageUrl }] : []),
    ...projects.map((p) => ({ imageUrl: p.heroImageUrl, title: p.title, href: `/projeler/${p.slug}` })),
  ];

  return (
    <div>
      {/* Hero — the company's own project photos as a video-like slideshow, huge centered headline */}
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pb-28 pt-32 text-center md:min-h-[88vh]">
        <HeroSlideshow slides={heroSlides} />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 35%, rgba(10,10,10,0.45) 65%, rgba(10,10,10,0.85) 100%)",
          }}
        />
        <div className="relative z-10 flex max-w-3xl flex-col items-center fade-up">
          <span className="mb-6 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-gold bg-porcelain p-0.5 sm:h-20 sm:w-20">
            <Image
              src="/logo.jpeg"
              alt="Hacıosmanoğlu Yapı"
              width={80}
              height={80}
              className="rounded-full object-cover"
            />
          </span>
          <p className="mb-5 rounded-full border border-gold/40 bg-obsidian/60 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-gold-light backdrop-blur">
            1984&apos;ten beri · İki nesil
          </p>
          <h1 className="font-display text-display-lg leading-[1.05] tracking-tight text-porcelain">{hero.headline}</h1>
          <p className="mt-6 max-w-md text-lg text-porcelain/80">{hero.subheadline}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/iletisim">{hero.primaryCtaLabel}</Button>
            <Button href="/projeler?status=ongoing" variant="outline">
              {hero.secondaryCtaLabel}
            </Button>
          </div>
          <Link
            href="/bakirkoy-kentsel-donusum-rehberi"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-porcelain/85 underline decoration-gold/60 underline-offset-4 hover:text-gold-light"
          >
            <BookOpen size={16} className="text-gold" /> Bakırköy Kentsel Dönüşüm Rehberi
          </Link>
        </div>
      </section>

      {/* Stats — signature skyline motif, on the primary light canvas */}
      <FadeInSection className="bg-canvas py-24">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {hero.stats.map((s, i) => (
              <div key={s.label} className="fade-up text-center md:text-left" style={{ animationDelay: `${i * 90}ms` }}>
                <div className="mx-auto md:mx-0">
                  <SkylineBars compact />
                </div>
                <p className="mt-4 font-display text-4xl font-bold tracking-tight text-ink">{s.value}</p>
                <p className="mt-1 text-sm text-inkMuted">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Risk quiz teaser */}
          <Link
            href="/binam-riskli-mi"
            className="group mt-20 flex flex-col gap-6 rounded-3xl bg-obsidian p-8 text-left md:flex-row md:items-center md:p-10"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/15">
              <ShieldQuestion size={28} className="text-gold" />
            </span>
            <span className="flex-1">
              <span className="block font-display text-2xl font-bold tracking-tight text-porcelain md:text-3xl">
                Binam riskli mi? 1 dakikada öğrenin.
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-porcelain/70">
                9 kısa soruyu yanıtlayın, binanız hakkında ücretsiz ön değerlendirme alın. Sonucu tek dokunuşla bize
                gönderin, keşfi biz planlayalım.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian transition-transform group-hover:bg-gold-light group-active:scale-95">
              Teste Başla
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </FadeInSection>

      {/* Bakırköy guide — promoted SEO content page */}
      <FadeInSection className="bg-canvas pb-24">
        <GuideFeature />
      </FadeInSection>

      {/* Featured projects — swipeable showcase of the company's own buildings */}
      {projects.length > 0 && (
        <FadeInSection className="bg-canvas pb-24">
          <FeaturedProjects projects={projects} />
        </FadeInSection>
      )}

      {/* Heritage — founding year and two generations, linked to the About page */}
      <FadeInSection className="bg-obsidian py-24">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">1984&apos;ten beri</p>
            <h2 className="font-display text-display-md text-porcelain">İki nesil, tek imza.</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-porcelain/75">
              Hacıosmanoğlu Yapı, 1984 yılında İrfan Cem Hacıosmanoğlu tarafından kuruldu. Etik ve dürüst anlayışla
              başlayan bu yolculuk, ikinci nesil Ömer Faruk Hacıosmanoğlu&apos;nun yenilikçi ve vizyoner atılımlarıyla
              ileriye taşındı. Bugün iki nesil birlikte çalışıyor.
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-2 gap-6">
              <div>
                <dt className="text-sm text-porcelain/60">Kuruluş</dt>
                <dd className="font-display text-4xl font-bold text-gold">1984</dd>
              </div>
              <div>
                <dt className="text-sm text-porcelain/60">Aile şirketi</dt>
                <dd className="font-display text-4xl font-bold text-gold">2 nesil</dd>
              </div>
            </dl>
            <Link
              href="/hakkimizda"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
            >
              Hikayemizi okuyun <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: "İrfan Cem Hacıosmanoğlu", role: "Kurucu", src: "/team/irfan-cem-haciosmanoglu.jpg" },
              { name: "Ömer Faruk Hacıosmanoğlu", role: "2. Nesil", src: "/team/omer-faruk-haciosmanoglu.jpg" },
            ].map((f) => (
              <figure key={f.name} className="overflow-hidden rounded-2xl bg-white/5">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={f.src}
                    alt={f.name}
                    fill
                    sizes="(min-width: 1024px) 280px, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{f.role}</p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-porcelain">{f.name}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* Bakırköy kentsel dönüşüm — process, area and why us, in the server-rendered HTML */}
      <FadeInSection className="bg-canvas py-24">
        <BakirkoyRenewalSection />
      </FadeInSection>

      {/* Why us — alternating light-grey section, Apple's classic rhythm */}
      <FadeInSection className="bg-canvasAlt py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">Neden Biz</p>
            <h2 className="font-display text-display-md text-ink">Süreci güvenle yönetiyoruz.</h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-2">
            {WHY_US.map((item, i) => {
              const Icon = WHY_US_ICONS[i]!;
              return (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-inkMuted">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </FadeInSection>

      {/* Process — a real sequence, numbering is justified here */}
      <FadeInSection className="bg-canvas py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">Süreç</p>
            <h2 className="font-display text-display-md text-ink">Kentsel dönüşüm adımları.</h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step}>
                <p className="font-display text-3xl font-bold text-gold">{p.step}</p>
                <p className="mt-3 font-semibold text-ink">{p.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-inkMuted">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* Testimonials — only real reviews from Studio; hidden while there are none */}
      {testimonials.length > 0 && (
        <FadeInSection className="bg-canvasAlt py-24">
          <TestimonialsSection testimonials={testimonials} googleProfileUrl={contact.googleProfileUrl} />
        </FadeInSection>
      )}

      {/* FAQ */}
      <FadeInSection className={testimonials.length > 0 ? "bg-canvas py-24" : "bg-canvasAlt py-24"}>
        <FaqSection />
      </FadeInSection>

      {/* Map */}
      <FadeInSection className={testimonials.length > 0 ? "bg-canvasAlt py-24" : "bg-canvas py-24"}>
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">Konum</p>
            <h2 className="font-display text-display-md text-ink">Bizi ziyaret edin.</h2>
          </div>
          <LocationCard
            address={contact.address}
            directionsUrl={contact.googleProfileUrl}
            className="mx-auto mt-12 max-w-5xl"
          />
        </div>
      </FadeInSection>

      <Footer />
    </div>
  );
}
