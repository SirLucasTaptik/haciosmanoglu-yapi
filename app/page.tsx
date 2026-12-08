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
import { ShieldCheck, Clock3, Eye, Users, ShieldQuestion, ArrowRight } from "lucide-react";
import { WHY_US, PROCESS_STEPS } from "@/lib/data/staticContent";
import { getHomepageHero, getContactInfo, getTestimonials } from "@/lib/sanity/content";

const WHY_US_ICONS = [ShieldCheck, Clock3, Eye, Users] as const;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [hero, contact, testimonials] = await Promise.all([getHomepageHero(), getContactInfo(), getTestimonials()]);

  return (
    <div>
      {/* Hero — full-bleed image, huge centered sans headline, generous negative space */}
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-32 text-center md:min-h-[85vh]">
        {/* Static fallback layer — shows whenever the video is hidden (prefers-reduced-motion) or hasn't loaded yet */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${hero.backgroundImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "grayscale(35%) brightness(0.5)",
          }}
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          poster={hero.backgroundImageUrl}
          className="hero-video absolute inset-0 h-full w-full object-cover"
          style={{ filter: "grayscale(35%) brightness(0.5)" }}
        >
          {/* Aerial night city footage — free for commercial use (Mixkit Stock Video Free License) */}
          <source src="https://assets.mixkit.co/videos/49845/49845-720.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.35) 60%, rgba(10,10,10,0.75) 100%)",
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
          <h1 className="font-display text-display-lg leading-[1.05] tracking-tight text-porcelain">{hero.headline}</h1>
          <p className="mt-6 max-w-md text-lg text-porcelain/80">{hero.subheadline}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/iletisim">{hero.primaryCtaLabel}</Button>
            <Button href="/projeler?status=ongoing" variant="outline">
              {hero.secondaryCtaLabel}
            </Button>
          </div>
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
            className="group mx-auto mt-20 flex max-w-5xl flex-col gap-6 rounded-3xl bg-obsidian p-8 text-left md:flex-row md:items-center md:p-10"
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
            googleProfileUrl={contact.googleProfileUrl}
            className="mx-auto mt-12 max-w-5xl"
          />
        </div>
      </FadeInSection>

      <Footer />
    </div>
  );
}
