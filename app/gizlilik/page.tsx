import type { Metadata } from "next";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Gizlilik ve KVKK Aydınlatma Metni",
  description:
    "Hacıosmanoğlu Yapı'nın 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
  alternates: { canonical: "/gizlilik" },
};

export default async function PrivacyPage() {
  const contact = await getContactInfo();

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Gizlilik / KVKK" }]} />
          <div className="mt-6">
            <SectionEyebrow>Gizlilik / KVKK</SectionEyebrow>
            <h1 className="font-display text-display-lg text-ink">Gizlilik ve KVKK.</h1>
            <p className="mt-4 text-base leading-relaxed text-inkMuted">
              Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, veri sorumlusu
              sıfatıyla {contact.companyName} tarafından kişisel verilerinizin nasıl işlendiği hakkında sizi
              bilgilendirmek amacıyla hazırlanmıştır.
            </p>
          </div>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-inkMuted">
            <section>
              <h2 className="font-semibold text-ink">Veri sorumlusu</h2>
              <p className="mt-2">
                {contact.companyName} · {contact.address} · {contact.phone} · {contact.email}
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-ink">Hangi verileri işliyoruz?</h2>
              <p className="mt-2">
                Sitemizde form bulunmaz. Bizimle telefon, WhatsApp veya e-posta yoluyla iletişime geçtiğinizde
                paylaştığınız ad soyad, telefon numarası, e-posta adresi ve talebinize ilişkin bilgiler (ör.
                fotoğraf, konum) işlenir. Ayrıca site kullanımını ölçmek için Google Analytics aracılığıyla çerezler
                ve benzeri teknolojilerle istatistiksel kullanım verileri toplanır.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-ink">Hangi amaçlarla işliyoruz?</h2>
              <p className="mt-2">
                Kişisel verileriniz; bilgi ve keşif taleplerinize yanıt vermek, sizinle iletişim kurmak, hizmetlerimizi
                sunmak ve sitemizi geliştirmek amaçlarıyla, KVKK&apos;nın 5. maddesinde belirtilen hukuki sebeplere
                dayanarak işlenir.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-ink">Veriler kimlerle paylaşılır?</h2>
              <p className="mt-2">
                Kişisel verileriniz, yasal yükümlülükler dışında üçüncü kişilerle paylaşılmaz. İletişim ve ölçüm için
                kullanılan hizmetlerin (ör. e-posta, WhatsApp, Google Analytics) altyapısında, ilgili hizmet
                sağlayıcılarının koşullarına tabi olarak işlenebilir.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-ink">Haklarınız</h2>
              <p className="mt-2">
                KVKK&apos;nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse
                bilgi talep etme, işlenme amacını öğrenme, aktarıldığı kişileri bilme, eksik veya yanlış işlenmişse
                düzeltilmesini, silinmesini veya yok edilmesini isteme, işlemeye itiraz etme ve zarara uğramanız
                hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.
              </p>
              <p className="mt-2">
                Taleplerinizi {contact.email} adresine e-posta göndererek veya {contact.address} adresine yazılı
                olarak iletebilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
