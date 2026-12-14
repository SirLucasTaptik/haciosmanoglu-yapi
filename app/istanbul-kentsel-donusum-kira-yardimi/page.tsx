import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/istanbul-kentsel-donusum-kira-yardimi";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "İstanbul Kentsel Dönüşüm Kira Yardımı";
const DESCRIPTION =
  "İstanbul kentsel dönüşüm kira yardımı: kimler başvurabilir, başvuru nereden yapılır, sözleşmede kira desteği nasıl yazılır ve Bakırköy'deki projelerimiz.";

export const metadata: Metadata = {
  title: { absolute: "İstanbul Kentsel Dönüşüm Kira Yardımı | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "İstanbul Kentsel Dönüşüm Kira Yardımı | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Kira yardımını Hacıosmanoğlu Yapı mı ödüyor?",
    a: "Hayır. 6306 sayılı Kanun kapsamındaki kira yardımı devlet tarafından, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı aracılığıyla sağlanır. Biz yapı firması olarak başvuru için gereken adımları ve belgeleri sizinle birlikte gözden geçiririz.",
  },
  {
    q: "Kira yardımına kimler başvurabilir?",
    a: "Riskli yapıdan tahliye edilen malikler ve kiracılar, mevzuattaki şartları sağlamaları hâlinde başvurabilir. Başvurunun kabulü ilgili mevzuata ve güncel resmi kararlara bağlıdır.",
  },
  {
    q: "Kira yardımı tutarı ve süresi ne kadar?",
    a: "Tutar ve süreler dönemsel olarak belirlenir. Bu yüzden sayfamızda rakam vermiyoruz; güncel koşulları resmi kaynaklardan ve başvuru aşamasında sizinle birlikte kontrol ediyoruz.",
  },
  {
    q: "Başvuru nereden yapılır?",
    a: "Başvuru e-Devlet üzerindeki 6306 Sayılı Kanun Kapsamında Kira Yardımı Başvurusu hizmetinden yapılabilir. İstanbul'a özel bilgilendirme için Bakanlığın İstanbul il teşkilatının sayfası da incelenebilir.",
  },
  {
    q: "Devlet kira yardımı dışında yükleniciden kira desteği alınabilir mi?",
    a: "Bu, malikler ile yüklenici arasındaki anlaşmaya bağlıdır. Yüklenicinin inşaat süresince kira desteği verip vermeyeceği, veriyorsa tutarı ve süresi sözleşmeye açıkça yazılmalıdır.",
  },
];

export default async function IstanbulKentselDonusumKiraYardimiPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "GeneralContractor",
      name: contact.companyName,
      url: siteUrl,
      telephone: contact.phoneHref,
      email: contact.email,
      address: contact.address,
      areaServed: "İstanbul",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteUrl },
        { "@type": "ListItem", position: 2, name: TITLE, item: `${siteUrl}${PATH}` },
      ],
    },
  ];

  return (
    <div className="bg-canvas">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: TITLE }]} />

          <header className="mt-6">
            <SectionEyebrow>İstanbul</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              İstanbul Kentsel Dönüşüm Kira Yardımı
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binanız yenilenirken nerede oturacağınız, kentsel dönüşüme karar verirken en çok düşündüğünüz konulardan
              biri. İstanbul kentsel dönüşüm kira yardımı, riskli yapıdan tahliye edilen hak sahiplerine devletin
              sağladığı bir destektir. Bu sayfada kimlerin başvurabileceğini, başvurunun nereden yapıldığını ve
              sözleşmede nelere dikkat etmeniz gerektiğini sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı özel bir yapı firmasıdır; kira yardımını ödeyen ya da başvuruyu onaylayan kurum
              değildir. Aşağıdaki bilgiler genel bilgilendirme amaçlıdır, güncel koşullar için resmi kaynaklara bakınız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul için kentsel dönüşüm kira yardımı
              </h2>
              <p>
                6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamında, binası riskli yapı
                olarak tespit edilip boşaltılan malikler ve kiracılar, şartları sağlamaları hâlinde Bakanlık tarafından
                verilen kira yardımına başvurabilir. Yardımın tutarı ve süresi dönemsel olarak belirlendiği için burada
                rakam vermiyoruz; bu bilgiyi her zaman güncel resmi kaynaktan kontrol etmenizi öneririz.
              </p>
              <p>
                Başvuru,{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-kentsel-donusum-kira-yardimi-basvurusu-4621"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet&apos;teki kira yardımı başvurusu
                </a>{" "}
                hizmetinden yapılabilir. İstanbul&apos;daki uygulamaya dair açıklamalar ise Bakanlığın İstanbul il
                teşkilatının{" "}
                <a
                  href="https://istanbulakdm.csb.gov.tr/kira-yardimi-104466"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  kira yardımı bilgilendirme sayfasında
                </a>{" "}
                yer alıyor.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Kira yardımı, sürecin bir parçasıdır ve genellikle riskli yapı tespitinden sonra gündeme gelir. Bu yüzden
                önce binanızın resmi tespit sürecini bilmek gerekir; bunun için{" "}
                <Link href="/blog/riskli-yapi-tespiti-nasil-yapilir" className={linkClass}>
                  riskli yapı tespiti nasıl yapılır
                </Link>{" "}
                yazımıza bakabilirsiniz. Tespitin ardından maliklerin arsa payları oranında karar alabildiğini anlatan{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımız da ortak kararı kolaylaştırır.
              </p>
              <p>
                Devletin sağladığı kira yardımı ile yüklenicinin verebileceği kira desteği farklı şeylerdir. Yükleniciyle
                anlaşırken inşaat süresince ayrıca kira desteği verilip verilmeyeceği, veriliyorsa tutarı ve süresi
                sözleşmeye açıkça yazılmalıdır. Bu ve benzeri maddeler için{" "}
                <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                  kat karşılığı sözleşmesinde dikkat edilmesi gereken 10 madde
                </Link>{" "}
                yazımızı okuyabilirsiniz. Kira yardımı, kredi faiz desteği ve muafiyetler gibi diğer devlet desteklerinin
                resmi kaynak bağlantıları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bir arada.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;te kurulan firmamız 2010&apos;a kadar Bağcılar, Güneşli ve Güngören&apos;de, 2010&apos;dan bu
                yana ise Bakırköy&apos;de kentsel dönüşüm projeleri yürütüyor. İncirli Caddesi No:16&apos;daki Defne Apartmanı&apos;nı ve Zuhuratbaba&apos;da
                Zümrütbahçe Sokak No:11&apos;deki Mine Apartmanı&apos;nı 2023&apos;te, Yeni İncirli Yolu
                No:23&apos;teki Mine Apartmanı&apos;nı ise 2020&apos;de hak sahiplerine teslim ettik. Zuhuratbaba
                Caddesi dört yol köşesindeki binamızın inşaatı sürüyor. Tüm binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Bizimle süreç ücretsiz keşifle başlar. Ardından zemin etüdü, kat karşılığı veya nakit anlaşma, ruhsat ve
                yıkım, inşaat ve anahtar teslimi gelir. Binanın boşaltılacağı tarih netleştiğinde, kira yardımı
                başvurusunu zamanında yapabilmeniz için takvimi sizinle önceden paylaşırız. Toplam süre binanın
                büyüklüğüne, maliklerin anlaşmasına ve ruhsat işlemlerine bağlı olduğundan kesin takvimi keşiften sonra
                çıkarıp sözleşmeye yazarız. İstanbul genelindeki çalışma şeklimiz için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasına göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık sorulan sorular</h2>
              <div className="divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
                {FAQ.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="font-semibold text-ink">{f.q}</h3>
                    <p className="mt-3 text-sm leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Kira yardımı ve süreç hakkında konuşalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              İstanbul kentsel dönüşüm kira yardımı ve binanızın dönüşüm takvimiyle ilgili sorularınızı telefonda ya da
              WhatsApp&apos;ta yanıtlayalım; ücretsiz keşif için randevunuzu birlikte belirleyelim.
            </p>
            <p className="mt-4 text-sm text-porcelain/75">
              {contact.address} · {contact.email}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`tel:${contact.phoneHref}`}>
                <Phone size={16} /> Hemen arayın: {contact.phone}
              </Button>
              <Button href={`https://wa.me/${contact.whatsappNumber}`} variant="outline">
                <MessageCircle size={16} /> WhatsApp
              </Button>
              <Button href="/iletisim" variant="outline">
                İletişim <ArrowRight size={16} />
              </Button>
            </div>
          </section>
        </div>
      </article>
      <Footer />
    </div>
  );
}
