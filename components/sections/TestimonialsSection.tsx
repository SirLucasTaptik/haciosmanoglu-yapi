import { Star, Quote } from "lucide-react";
import type { TestimonialData } from "@/lib/sanity/content";

export function TestimonialsSection({
  testimonials,
  googleProfileUrl,
}: {
  testimonials: TestimonialData[];
  googleProfileUrl: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <div className="container-page">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">Yorumlar</p>
        <h2 className="font-display text-display-md text-ink">Ailelerin gözünden.</h2>
      </div>
      <div
        className={
          testimonials.length === 1
            ? "mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4"
            : testimonials.length === 2
              ? "mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2"
              : "mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3"
        }
      >
        {testimonials.map((t) => (
          <figure key={t._id} className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5" aria-label={`${t.rating} yıldız`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < t.rating ? "fill-[#FBBC04] text-[#FBBC04]" : "text-black/15"}
                  />
                ))}
              </div>
              <Quote size={20} className="text-gold/40" />
            </div>
            <blockquote
              className={`mt-4 flex-1 leading-relaxed text-ink ${testimonials.length === 1 ? "text-base md:text-lg" : "text-sm"}`}
            >
              {t.text}
            </blockquote>
            <figcaption className="mt-5 border-t border-black/8 pt-4">
              <p className="text-sm font-semibold text-ink">{t.name}</p>
              {(t.project || t.source === "google") && (
                <p className="mt-0.5 text-xs text-inkMuted">
                  {[t.project, t.source === "google" ? "Google yorumu" : null].filter(Boolean).join(" · ")}
                </p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 text-center">
        <a
          href={googleProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-gold hover:underline"
        >
          Tüm yorumları Google&apos;da görün →
        </a>
      </div>
    </div>
  );
}
