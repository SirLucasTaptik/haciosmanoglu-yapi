import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { FAQ_ITEMS } from "@/lib/data/staticContent";

type FaqQuestion = (typeof FAQ_ITEMS)[number]["question"];

// Ana sayfadaki SSS'den seçilen soruları alt sayfalarda gösterir.
// FAQPage yapılandırılmış verisi yalnızca ana sayfada (FaqSection) kalır.
export function FaqList({ questions, className }: { questions: FaqQuestion[]; className?: string }) {
  const items = FAQ_ITEMS.filter((item) => questions.includes(item.question));

  return (
    <div className={className}>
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
