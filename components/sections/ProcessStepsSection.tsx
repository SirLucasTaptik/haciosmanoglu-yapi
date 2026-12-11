import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROCESS_STEPS } from "@/lib/data/staticContent";

// Ana sayfadaki "Kentsel dönüşüm adımları" bölümünün alt sayfalar için sade hâli.
export function ProcessStepsSection({ className }: { className?: string }) {
  return (
    <div className={className}>
      <SectionEyebrow>Süreç</SectionEyebrow>
      <h2 className="font-display text-display-md text-ink">Kentsel dönüşüm adımları.</h2>
      <ol className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
        {PROCESS_STEPS.map((p) => (
          <li key={p.step}>
            <p className="font-display text-2xl font-bold text-gold">{p.step}</p>
            <p className="mt-2 font-semibold text-ink">{p.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-inkMuted">{p.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
