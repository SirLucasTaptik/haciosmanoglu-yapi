import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/riskli-yapi-tespiti-ve-karot";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Riskli Yapı Tespiti ve Karot";
const DESCRIPTION =
  "Riskli yapı tespiti ve karot nedir, binadan beton numunesi neden alınır, süreç nasıl işler, hangi belgeler gerekir ve malikler nelere dikkat etmeli?";

export const metadata: Metadata = {
  title: { absolute: "Riskli Yapı Tespiti ve Karot | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Riskli Yapı Tespiti ve Karot | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Karot nedir, neden alınır?",
    a: "Karot, binanın taşıyıcı elemanlarından özel bir aletle kesilerek çıkarılan silindir biçimli beton numunesidir. Numuneler laboratuvarda test edilerek betonun dayanımı hakkında bilgi edinilir; bu bilgi riskli yapı değerlendirmesinde kullanılır.",
  },
  {
    q: "Karotu Hacıosmanoğlu Yapı mı alıyor?",
    a: "Hayır. Resmi riskli yapı tespiti ve bu kapsamdaki karot alımı, Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır. Biz bir yapı firması olarak binanızı ücretsiz keşifte yerinde inceler, tespit sonrası dönüşüm sürecinde yanınızda oluruz.",
  },
  {
    q: "Karot alınması binaya zarar verir mi?",
    a: "Numuneler, yönetmelikte tarif edilen esaslara göre ve uzmanlar tarafından alınır. Numune alınan noktaların usulüne uygun şekilde kapatılıp kapatılmayacağını işe başlamadan önce tespiti yapacak kuruluşa sormanızı öneririz.",
  },
  {
    q: "Tespit sonucuna itiraz edebilir miyim?",
    a: "Evet. Malikler, tespitin tebliğinden itibaren 15 gün içinde itiraz edebilir. İtiraz başvurusu e-Devlet üzerinden de yapılabilir.",
  },
  {
    q: "\"Binam riskli mi?\" testi resmi tespitin yerine geçer mi?",
    a: "Geçmez. Sitemizdeki test yalnızca ön fikir vermek içindir. Binanın riskli olup olmadığı, lisanslı bir kuruluşun yaptığı ve onaylanan tespitle kesinleşir.",
  },
];

export default async function RiskliYapiTespitiVeKarotPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: `${siteUrl}${PATH}`,
      inLanguage: "tr-TR",
      publisher: { "@type": "GeneralContractor", name: contact.companyName, url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "GeneralContractor",
      name: contact.companyName,
      url: siteUrl,
      telephone: contact.phoneHref,
      email: contact.email,
      address: contact.address,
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
            <SectionEyebrow>Rehber</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Riskli Yapı Tespiti ve Karot
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Riskli yapı tespiti ve karot, kentsel dönüşüme hazırlanan maliklerin sıkça birlikte duyduğu iki kavramdır.
              Binadan neden beton numunesi alındığını, incelemenin hangi adımlarla ilerlediğini, hangi bilgileri
              hazırlamanız gerektiğini ve sık yapılan hataları bu sayfada sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir tespit kuruluşu değildir; resmi riskli yapı tespitini Bakanlık tarafından
              lisanslandırılmış kurum ve kuruluşlar yapar. Biz kentsel dönüşüm projeleri yürüten özel bir yapı
              firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Bir binanın deprem açısından riskli olup olmadığına, 6306 sayılı Kanun kapsamında yetkili kuruluşların
                yaptığı inceleme sonucunda karar verilir. Bu incelemenin önemli bir parçası karottur: Kolon ve perde
                gibi taşıyıcı elemanlardan silindir biçimli beton numuneleri çıkarılır ve laboratuvarda test edilir.
                Elde edilen sonuçlar, donatı ve zemin bilgileriyle birlikte değerlendirilerek rapor hazırlanır.
              </p>
              <p>
                Yani karot tek başına bir karar değildir; binanın genel durumunu ortaya koyan verilerden biridir.
                Sonuç, raporun ilgili idare tarafından onaylanmasıyla kesinleşir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>Binasını kentsel dönüşüme sokmayı düşünen kat malikleri</li>
                <li>Binasının depreme dayanıklılığı hakkında net bilgi edinmek isteyen ev sahipleri</li>
                <li>Kira yardımı gibi destekler için önce resmi tespitin gerektiğini öğrenen malik ve kiracılar</li>
                <li>Bina yönetimi adına süreci başlatmak isteyen yöneticiler</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  Maliklerden biri ya da kanuni temsilcisi, lisanslı bir kuruluşa başvurur. Tüm maliklerin birlikte
                  başvurması gerekmez.
                </li>
                <li>
                  Kuruluşun ekibi binayı yerinde inceler; taşıyıcı elemanlardan karot numuneleri alınır ve donatı
                  durumu kontrol edilir.
                </li>
                <li>Numuneler laboratuvarda test edilir, zemin bilgileriyle birlikte değerlendirilir.</li>
                <li>Hazırlanan rapor kontrol ve onay için yetkili idareye gönderilir.</li>
                <li>
                  Bina riskli bulunursa durum tapuya işlenir ve maliklere bildirilir; malikler 15 gün içinde itiraz
                  edebilir.
                </li>
              </ol>
              <p>
                Her adımın ayrıntısını{" "}
                <Link href="/blog/riskli-yapi-tespiti-nasil-yapilir" className={linkClass}>
                  Riskli yapı tespiti nasıl yapılır?
                </Link>{" "}
                yazımızda anlattık. Tespitten sonraki kararlar, sözleşme ve inşaat aşamaları için{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamıza göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Gerekli belgeler ve resmi kaynaklar
              </h2>
              <p>
                Başvuruda tapu bilgileri ve binaya ait bilgiler istenir. Varsa binanın eski projesi ve ruhsat
                bilgilerini de elinizin altında bulundurmak incelemeyi kolaylaştırır. Ekibin kolon ve perdelere
                ulaşabilmesi için bodrum, otopark ve dairelere giriş konusunda komşularınızla önceden konuşmanız
                faydalı olur.
              </p>
              <p>Resmi bilgi için yalnızca ilgili kurumların sayfalarına güvenin:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <a
                    href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Riskli Yapı Tespiti – e-Devlet
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.turkiye.gov.tr/csb-ebasvuru-2773"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Riskli Yapı Tespitine İtiraz – e-Devlet
                  </a>
                </li>
                <li>
                  <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Kentsel Dönüşüm Başkanlığı
                  </a>{" "}
                  ve 6306 sayılı Kanun için{" "}
                  <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    mevzuat.gov.tr
                  </a>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Lisansı olmayan bir firmaya inceleme yaptırmak. Kuruluşun lisanslı olup olmadığını e-Devlet
                  üzerinden kontrol edin.
                </li>
                <li>
                  İnternetteki testleri ya da ön değerlendirmeleri resmi sonuç gibi görmek. Ön fikir faydalıdır ama
                  resmi tespitin yerini tutmaz.
                </li>
                <li>Tebliğden sonra 15 günlük itiraz süresini kaçırmak.</li>
                <li>
                  Tespit sonucu belli olmadan bir firmayla bağlayıcı anlaşma yapmak. Önce binanın durumu netleşmeli,
                  ardından malikler birlikte karar vermelidir.
                </li>
              </ul>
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

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Profesyonel destek almak</h2>
              <p>
                Hacıosmanoğlu Yapı 1984&apos;ten bu yana inşaat yapan bir aile firmasıdır; ofisimiz Bakırköy
                Kartaltepe&apos;dedir. Resmi tespit öncesinde binanızı ücretsiz keşifle yerinde inceliyor, tespit
                sonrasında ise malik kararından sözleşmeye, ruhsattan teslime kadar dönüşüm sürecini birlikte
                yürütüyoruz. Önce kısa bir ön fikir edinmek isterseniz{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testini kullanabilirsiniz. Tamamladığımız ve devam eden binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamızda, firmamızı ise{" "}
                <Link href="/" className={linkClass}>
                  ana sayfamızda
                </Link>{" "}
                tanıyabilirsiniz.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Binanızın durumunu birlikte değerlendirelim
            </h2>
            <p className="mt-4 text-porcelain/75">
              Riskli yapı tespiti öncesinde ya da sonrasında aklınıza takılanları konuşmak için hemen arayın veya
              WhatsApp&apos;tan yazın; ücretsiz keşif randevunuzu birlikte belirleyelim.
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
