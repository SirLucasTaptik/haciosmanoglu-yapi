import { Instagram, Facebook, ArrowUpRight } from "lucide-react";

interface SocialCardsProps {
  instagramUrl?: string;
  facebookUrl?: string;
}

/** Big "follow us" CTAs for Instagram and Facebook. */
export function SocialCards({ instagramUrl, facebookUrl }: SocialCardsProps) {
  if (!instagramUrl && !facebookUrl) return null;

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
      {instagramUrl && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-3xl bg-gradient-to-br from-[#FEDA75] via-[#D62976] to-[#4F5BD5] p-5 text-white shadow-sm transition-transform active:scale-[0.98]"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <Instagram size={24} />
          </span>
          <span className="flex-1">
            <span className="block font-semibold">Instagram&apos;da takip edin</span>
            <span className="block text-sm text-white/85">@haciosmanogluyapi</span>
          </span>
          <ArrowUpRight
            size={18}
            className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      )}
      {facebookUrl && (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-3xl bg-[#1877F2] p-5 text-white shadow-sm transition-transform active:scale-[0.98]"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <Facebook size={24} />
          </span>
          <span className="flex-1">
            <span className="block font-semibold">Facebook&apos;ta beğenin</span>
            <span className="block text-sm text-white/85">Hacıosmanoğlu Yapı</span>
          </span>
          <ArrowUpRight
            size={18}
            className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      )}
    </div>
  );
}
