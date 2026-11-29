import { Star, ArrowUpRight } from "lucide-react";

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

export function GoogleReviewCard({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group mx-auto block max-w-3xl rounded-3xl bg-white p-6 text-left shadow-[0_8px_30px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] md:p-8"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-canvasAlt">
          <GoogleLogo className="h-9 w-9" />
        </div>
        <div className="flex-1">
          <p className="font-display text-2xl font-bold tracking-tight text-ink">
            Google&apos;da bizi bulun ve yıldız verin
          </p>
          <div className="mt-2 flex items-center gap-1" aria-label="5 yıldız">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="fill-[#FBBC04] text-[#FBBC04]" />
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-inkMuted">
            Bizimle çalışmaktan memnun kaldıysanız Google&apos;da birkaç kelimeyle deneyiminizi paylaşın. Yorumunuz,
            bize güvenecek yeni ailelere yol gösteriyor.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian transition-transform group-hover:bg-gold-light group-active:scale-95">
          Yorum Yap
          <ArrowUpRight size={16} />
        </span>
      </div>
    </a>
  );
}
