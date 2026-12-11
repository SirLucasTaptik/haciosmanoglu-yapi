"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export function ProjectGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = images.length;
  const currentImage = images[index] ?? images[0] ?? "";
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, prev, next]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || end === undefined || count < 2) return;
    if (end - start > 50) prev();
    if (start - end > 50) next();
  };

  const navButton = "flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/70 backdrop-blur";

  return (
    <>
      <div
        className="group relative aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 sm:aspect-[4/3] md:aspect-auto md:h-[34rem]"
        onClick={() => setOpen(true)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Image
          src={currentImage}
          alt={alt}
          width={1600}
          height={1000}
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-obsidian/70 px-3 py-1.5 text-xs font-medium text-porcelain backdrop-blur">
          <Expand size={13} /> Büyüt
        </span>
        {count > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            <span className="mr-1 rounded-full bg-obsidian/70 px-2.5 py-1 font-mono text-xs text-porcelain">
              {index + 1} / {count}
            </span>
            <button onClick={prev} className={navButton} aria-label="Önceki görsel">
              <ChevronLeft size={18} className="text-porcelain" />
            </button>
            <button onClick={next} className={navButton} aria-label="Sonraki görsel">
              <ChevronRight size={18} className="text-porcelain" />
            </button>
          </div>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} görselleri`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
          onClick={() => setOpen(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative h-[85vh] w-[94vw]">
            <Image src={currentImage} alt={alt} width={1600} height={1000} sizes="94vw" className="absolute inset-0 h-full w-full object-contain" />
          </div>
          <button
            onClick={() => setOpen(false)}
            className={`${navButton} absolute right-4 top-4`}
            aria-label="Kapat"
            autoFocus
          >
            <X size={20} className="text-porcelain" />
          </button>
          {count > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className={`${navButton} absolute left-4 top-1/2 -translate-y-1/2`}
                aria-label="Önceki görsel"
              >
                <ChevronLeft size={20} className="text-porcelain" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className={`${navButton} absolute right-4 top-1/2 -translate-y-1/2`}
                aria-label="Sonraki görsel"
              >
                <ChevronRight size={20} className="text-porcelain" />
              </button>
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-sm text-porcelain/80">
                {index + 1} / {count}
              </span>
            </>
          )}
        </div>
      )}
    </>
  );
}
