import { MapPin, Navigation, Star } from "lucide-react";

interface LocationCardProps {
  address: string;
  googleProfileUrl: string;
  className?: string;
}

/** Map + business name/address + "Yol Tarifi Al" / "Google'da Görüntüle". Used on the homepage and /iletisim. */
export function LocationCard({ address, googleProfileUrl, className = "" }: LocationCardProps) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-white shadow-sm md:grid md:grid-cols-2 ${className}`}>
      <iframe
        title="Hacıosmanoğlu Yapı Konum"
        src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
        className="h-64 w-full md:h-full md:min-h-72"
        style={{ border: 0 }}
        loading="lazy"
      />
      <div className="flex flex-col gap-5 p-6">
        <div>
          <p className="font-semibold text-ink">HACIOSMANOĞLU YAPI</p>
          <div className="mt-2 flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
            <p className="text-sm text-inkMuted">{address}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian transition-transform hover:bg-gold-light active:scale-95"
          >
            <Navigation size={15} />
            Yol Tarifi Al
          </a>
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-gold"
          >
            <Star size={15} />
            Google&apos;da Görüntüle
          </a>
        </div>
      </div>
    </div>
  );
}
