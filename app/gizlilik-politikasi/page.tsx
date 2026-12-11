import type { Metadata } from "next";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
  description:
    "Hacıosmanoğlu Yapı web sitesinde kişisel verilerin nasıl işlendiğine ve 6698 sayılı KVKK kapsamındaki haklarınıza dair bilgilendirme.",
  alternates: { canonical: "/gizlilik-politikasi" },
};

export default async function PrivacyPage() {
  const contact = await getContactInfo();

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Gizlilik ve KVKK" }]} />
          <div className="mt-6">
            <SectionEyebrow>Gizlilik ve KVKK</SectionEyebrow>
            <h1 className="font-display text-display-lg text-ink">Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
          </div>

          <div className="mt-8 space-y-8 text-base leading-relaxed text-inkMuted">
            <section>
              <h2 className="font-display text-xl font-semibold text-ink">Veri sorumlusu</h2>
              <p className="mt-2">
                6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında veri sorumlusu{" "}
                {contact.companyName}&apos;dır. Adres: {contact.address}
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-ink">Hangi verileri işliyoruz?</h2>
              <p className="mt-2">
                Web sitemizde form bulunmaz. Bize telefon, WhatsApp veya e-posta ile ulaştığınızda paylaştığınız
                bilgiler (ör. ad soyad, telefon numarası, e-posta adresi ve talebinizin içeriği) yalnızca
                talebinizi yanıtlamak ve sizinle iletişim kurmak amacıyla işlenir.
              </p>
              <p className="mt-2">
                Sitemizin nasıl kullanıldığını anlamak için Google Analytics kullanılmaktadır. Bu hizmet, çerezler
                aracılığıyla ziyaret istatistiklerini toplayabilir.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-ink">KVKK kapsamındaki haklarınız</h2>
              <p className="mt-2">
                KVKK&apos;nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse
                buna ilişkin bilgi talep etme, işlenme amacını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik
                veya yanlış işlenmişse düzeltilmesini ve kanuni şartlar oluştuğunda silinmesini isteme haklarına
                sahipsiniz.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-ink">İletişim</h2>
              <p className="mt-2">
                Haklarınızı kullanmak ve sorularınız için bize {contact.email} adresinden veya {contact.phone}{" "}
                numarasından ulaşabilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
