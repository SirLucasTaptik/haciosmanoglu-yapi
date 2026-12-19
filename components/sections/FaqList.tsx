import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { FAQ_ITEMS } from "@/lib/data/staticContent";

type FaqQuestion = (typeof FAQ_ITEMS)[number]["question"];

// Ana sayfadaki SSS'den seçilen soruları alt sayfalarda gösterir.
// withJsonLd verilirse, sayfada görünen sorular için FAQPage yapılandırılmış verisi de eklenir.
export function FaqList({
  questions,
  className,
  withJsonLd = false,
}: {
  questions: FaqQuestion[];
  className?: string;
  withJsonLd?: boolean;
}) {
  const items = FAQ_ITEMS.filter((item) => questions.includes(item.question));
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className={className}>
      {withJsonLd && items.length >= 2 && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <SectionEyebrow>SSS</SectionEyebrow>
      <h2 className="font-display text-display-md text-ink">Sık sorulan sorular.</h2>
      <div className="mt-8 divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
        {items.map((item) => (
          <div key={item.question} className="py-5">
            <h3 className="font-semibold text-ink">{item.question}</h3>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
