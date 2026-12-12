"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";

export interface HeroSlide {
  imageUrl: string;
  title?: string;
  href?: string;
}

const SLIDE_MS = 6000;

/**
 * Video-like hero background: the company's own project photos cross-fade with a slow
 * "Ken Burns" zoom/pan. Story-style progress bars and the current project's name sit at the bottom.
 * With prefers-reduced-motion it stays on the first photo, without zoom.
 */
export function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the progress-bar animation on every slide change
  // Only the first photo loads up front; the rest are mounted after the page has loaded so they
  // don't compete with it for bandwidth (they sit in the viewport at opacity 0, so lazy-loading won't help).
  const [warm, setWarm] = useState(false);

  useEffect(() => {
    if (slides.length < 2) return;
    const start = () => window.setTimeout(() => setWarm(true), 1500);
    if (document.readyState === "complete") {
      const t = start();
      return () => window.clearTimeout(t);
    }
    let t: number | undefined;
    const onLoad = () => (t = start());
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      if (t) window.clearTimeout(t);
    };
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
      setCycle((c) => c + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[index];

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-obsidian">
        {slides.map((slide, i) => (
          <div
            key={slide.imageUrl}
            className={clsx(
              "absolute inset-0 transition-opacity duration-[1500ms] ease-in-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            {(i === 0 || warm) && (
              <Image
                src={slide.imageUrl}
                alt={slide.title ?? "Hacıosmanoğlu Yapı"}
                width={1920}
                height={1080}
                priority={i === 0}
                sizes="100vw"
                className={clsx(
                  "absolute inset-0 h-full w-full object-cover object-[center_35%]",
                  i === index && (i % 2 === 0 ? "kenburns-a" : "kenburns-b"),
                )}
                // Re-key on each cycle so the zoom restarts when a slide comes back around.
                key={i === index ? `active-${cycle}` : "idle"}
              />
            )}
          </div>
        ))}
      </div>

      {slides.length > 1 && current && (
        <div className="absolute inset-x-0 bottom-0 z-10 pb-6">
          <div className="container-page flex items-end justify-between gap-6">
            {current.title ? (
              current.href ? (
                <Link
                  href={current.href}
                  className="text-left text-xs text-porcelain/80 transition-colors hover:text-gold"
                >
                  <span className="block font-mono uppercase tracking-[0.2em] text-gold">Projelerimizden</span>
                  <span className="mt-1 block text-sm font-semibold text-porcelain">{current.title}</span>
                </Link>
              ) : (
                <span className="text-sm font-semibold text-porcelain">{current.title}</span>
              )
            ) : (
              <span />
            )}
            <div className="flex w-32 gap-1.5 sm:w-48" aria-hidden="true">
              {slides.map((slide, i) => (
                <span key={slide.imageUrl} className="h-[3px] flex-1 overflow-hidden rounded-full bg-porcelain/25">
                  <span
                    key={i === index ? `bar-${cycle}` : "bar"}
                    className={clsx(
                      "block h-full rounded-full bg-gold",
                      i < index && "w-full",
                      i > index && "w-0",
                      i === index && "hero-progress",
                    )}
                    style={i === index ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
