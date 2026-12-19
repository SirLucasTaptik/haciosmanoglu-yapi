import type { Metadata } from "next";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { RiskQuiz } from "@/components/sections/RiskQuiz";
import { FaqList } from "@/components/sections/FaqList";
import { getContactInfo } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Binam Riskli mi? — Ücretsiz Ön Değerlendirme",
  description:
    "9 kısa soruyla binanızın deprem riski hakkında ön fikir edinin. Sonucu tek dokunuşla Hacıosmanoğlu Yapı'ya gönderin, ücretsiz keşif planlayalım.",
  alternates: { canonical: "/binam-riskli-mi" },
};

export default async function RiskQuizPage() {
  const contact = await getContactInfo();

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-2xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Binam riskli mi?" }]} />
          <div className="mt-6">
            <SectionEyebrow>Ücretsiz ön değerlendirme</SectionEyebrow>
            <h1 className="font-display text-display-lg text-ink">Binam riskli mi?</h1>
            <p className="mt-4 text-base text-inkMuted">
              9 kısa soruyu yanıtlayın, binanız hakkında 1 dakikada ön fikir edinin. Kişisel bilgi istemiyoruz.
            </p>
          </div>
          <div className="mt-10">
            <RiskQuiz whatsappNumber={contact.whatsappNumber} />
          </div>

          <FaqList
            questions={[
              "Binamın riskli olup olmadığını nasıl öğrenirim?",
              "Kat malikleri arasında oy birliği gerekli mi?",
              "Kira yardımı alabilir miyim?",
            ]}
            className="mt-16"
            withJsonLd
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}
