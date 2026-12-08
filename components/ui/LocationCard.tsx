import { MapPin, Navigation } from "lucide-react";

interface LocationCardProps {
  address: string;
  /** Link opened by "Yol Tarifi Al" (Google profile, a Maps link, or a directions URL). */
  directionsUrl: string;
  /** Heading above the address. */
  name?: string;
  /** What the embedded map searches for; defaults to the address. */
  mapQuery?: string;
  className?: string;
}

/** Map + name/address + "Yol Tarifi Al". Used on the homepage, /iletisim and project detail pages. */
export function LocationCard({
  address,
  directionsUrl,
  name = "HACIOSMANOĞLU YAPI",
  mapQuery,
  className = "",
}: LocationCardProps) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-white shadow-sm md:grid md:grid-cols-2 ${className}`}>
      <iframe
        title={`${name} konum`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery ?? address)}&output=embed`}
        className="h-64 w-full md:h-full md:min-h-72"
        style={{ border: 0 }}
        loading="lazy"
      />
      <div className="flex flex-col gap-5 p-6">
        <div>
          <p className="font-semibold text-ink">{name}</p>
          <div className="mt-2 flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
            <p className="text-sm text-inkMuted">{address}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian transition-transform hover:bg-gold-light active:scale-95"
          >
            <Navigation size={15} />
            Yol Tarifi Al
          </a>
        </div>
      </div>
    </div>
  );
}
