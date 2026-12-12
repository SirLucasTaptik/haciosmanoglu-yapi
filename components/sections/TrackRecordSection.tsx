import { CheckCircle2, Clock } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { COMPLETED_WORKS, ONGOING_WORKS } from "@/lib/data/trackRecord";

/** "Son 10 yılın işleri": the firm's full list of finished (with occupancy date) and ongoing works. */
export function TrackRecordSection({ className }: { className?: string }) {
  const completed = [...COMPLETED_WORKS].reverse(); // newest first

  return (
    <section id="son-10-yil" className={className}>
      <SectionEyebrow>Son 10 yıl</SectionEyebrow>
      <h2 className="font-display text-display-md text-ink">Son 10 yılın işleri.</h2>
      <p className="mt-4 max-w-2xl text-inkMuted">
        Son 10 yılda iskanını alarak teslim ettiğimiz {COMPLETED_WORKS.length} bina ve ruhsat aşamasındaki{" "}
        {ONGOING_WORKS.length} projemiz. Tüm bilgiler resmi ada / parsel kayıtlarına dayanır.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-3 md:p-8">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-gold-dark" />
            <h3 className="font-semibold text-ink">Tamamlanan işler</h3>
            <span className="ml-auto rounded-full bg-canvasAlt px-2.5 py-0.5 font-mono text-xs text-inkMuted">
              {COMPLETED_WORKS.length}
            </span>
          </div>
          <table className="mt-5 w-full text-left text-sm">
            <thead className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
              <tr className="border-b border-black/10">
                <th className="py-2 pr-3 font-normal">Konum</th>
                <th className="hidden py-2 pr-3 font-normal sm:table-cell">Ada / Parsel</th>
                <th className="py-2 text-right font-normal">İskan</th>
              </tr>
            </thead>
            <tbody>
              {completed.map((w) => (
                <tr key={`${w.neighborhood}-${w.parcel}`} className="border-b border-black/5 last:border-0">
                  <td className="py-3 pr-3">
                    <span className="block font-medium text-ink">{w.neighborhood}</span>
                    <span className="block text-xs text-inkMuted">
                      {w.district}
                      <span className="sm:hidden"> · {w.parcel}</span>
                    </span>
                  </td>
                  <td className="hidden py-3 pr-3 text-inkMuted sm:table-cell">{w.parcel}</td>
                  <td className="whitespace-nowrap py-3 text-right font-mono text-xs text-ink">{w.occupancyDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-3xl bg-obsidian p-6 text-porcelain shadow-sm md:p-8 lg:col-span-2 lg:self-start">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-gold" />
            <h3 className="font-semibold">Devam eden işler</h3>
            <span className="ml-auto rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs text-porcelain/80">
              {ONGOING_WORKS.length}
            </span>
          </div>
          <ul className="mt-5 space-y-4">
            {ONGOING_WORKS.map((w) => (
              <li
                key={`${w.neighborhood}-${w.parcel}`}
                className="border-b border-white/10 pb-4 last:border-0 last:pb-0"
              >
                <p className="font-medium">
                  {w.neighborhood} <span className="text-porcelain/60">· {w.district}</span>
                </p>
                <p className="mt-0.5 text-sm text-porcelain/70">{w.parcel}</p>
                <p
                  className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs ${
                    w.status.startsWith("Ruhsat alındı") ? "bg-gold text-obsidian" : "bg-white/10 text-porcelain/85"
                  }`}
                >
                  {w.status}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
