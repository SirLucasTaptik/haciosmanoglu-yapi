import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data/staticContent";

export function FaqSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="container-page">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">SSS</p>
        <h2 className="font-display text-display-md text-ink">Sık sorulan sorular.</h2>
      </div>
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown size={18} className="shrink-0 text-gold transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
