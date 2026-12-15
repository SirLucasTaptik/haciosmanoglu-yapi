import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul-il-mudurlugu";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm İstanbul İl Müdürlüğü";
const DESCRIPTION =
  "Kentsel dönüşüm İstanbul İl Müdürlüğü'nün süreçteki yeri, resmi başvuru kanalları ve riskli yapı raporu sonrası adımlar; ücretsiz keşif için bize ulaşın.";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm İstanbul İl Müdürlüğü | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm İstanbul İl Müdürlüğü | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Hacıosmanoğlu Yapı, İstanbul İl Müdürlüğü'nün bir birimi mi?",
    a: "Hayır. Hacıosmanoğlu Yapı, Bakırköy Kartaltepe'de ofisi bulunan özel bir yapı firmasıdır. Resmi başvurular, onaylar ve kararlar ilgili kamu kurumlarına aittir; biz bina sahiplerine keşif, anlaşma ve inşaat aşamalarında destek veriyoruz.",
  },
  {
    q: "Riskli yapı tespiti için il müdürlüğüne mi gitmeliyim?",
    a: "Riskli yapı tespitini Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından lisanslandırılmış kurum ve kuruluşlar yapar. Lisanslı kuruluşların listesine e-Devlet'teki Riskli Yapı Tespiti hizmetinden ulaşabilirsiniz. Hazırlanan rapor ise kontrol ve onay için ilgili il müdürlüğüne ya da yetkili idareye gönderilir.",
  },
  {
    q: "Riskli yapı tespitine itiraz edebilir miyim?",
    a: "Evet. Malikler, tespitin kendilerine tebliğinden itibaren 15 gün içinde itiraz edebilir. İtiraz başvurusu e-Devlet üzerinden de yapılabilir; itirazları Bakanlık bünyesindeki teknik heyetler inceler.",
  },
  {
    q: "İl müdürlüğünün güncel adres ve telefon bilgisine nereden ulaşırım?",
    a: "İstanbul Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü'nün güncel adres ve telefon bilgileri resmi sitesi istanbul.csb.gov.tr adresindeki iletişim sayfasında yer alır. Kamu kurumlarının iletişim bilgileri ve çalışma saatleri değişebileceğinden ziyaretten önce bu sayfadan teyit etmenizi öneririz.",
  },
  {
    q: "Binam için ücretsiz keşif nasıl talep ederim?",
    a: "Telefon, WhatsApp veya e-posta ile bize ulaşmanız yeterli. Binanızı yerinde inceler, ön değerlendirmeyi ve kat karşılığı ya da nakit anlaşma seçeneklerini sizinle paylaşırız.",
  },
];

export default async function KentselDonusumIstanbulIlMudurluguPage() {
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
              Kentsel Dönüşüm İstanbul İl Müdürlüğü
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşüm İstanbul İl Müdürlüğü araması yapan maliklerin çoğu, binasıyla ilgili resmi işlemin hangi
              kurumda yürüdüğünü öğrenmek ister. Bu sayfada il müdürlüğünün süreçteki yerini, resmi başvuru kanallarını
              ve rapor sonrasında sizi bekleyen adımları sade bir dille özetledik.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; İstanbul&apos;da kentsel dönüşüm projeleri yürüten özel
              bir yapı firmasıdır. Resmi bilgiler için aşağıdaki kamu kaynaklarına başvurmanızı öneririz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İl müdürlüğü kentsel dönüşümde ne zaman devreye girer?
              </h2>
              <p>
                İstanbul&apos;da riskli yapıların dönüşümü 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi
                Hakkında Kanun kapsamında yürür. Süreç, binanın riskli olup olmadığının belirlenmesiyle başlar. Bu
                tespiti il müdürlüğü değil, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından
                lisanslandırılmış kurum ve kuruluşlar yapar. Lisanslı kuruluşlara{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet Riskli Yapı Tespiti
                </a>{" "}
                hizmetinden ulaşabilirsiniz.
              </p>
              <p>
                Kuruluşun hazırladığı rapor, kontrol ve onay için ilgili il müdürlüğüne ya da yetkili idareye
                gönderilir. Bina riskli yapı olarak belirlenirse bu durum tapu kütüğüne işlenir ve maliklere tebliğ
                edilir. Tespitin tüm aşamalarını{" "}
                <Link href="/blog/riskli-yapi-tespiti-nasil-yapilir" className={linkClass}>
                  riskli yapı tespiti nasıl yapılır
                </Link>{" "}
                yazımızda adım adım anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul İl Müdürlüğü bilgileri ve resmi site
              </h2>
              <p>
                Kentsel dönüşüm işlemlerinde İstanbul&apos;daki resmi muhatap, Çevre, Şehircilik ve İklim Değişikliği
                Bakanlığı&apos;na bağlı İstanbul Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü&apos;dür. Müdürlüğün
                güncel adres, telefon ve çalışma saati bilgileri resmi sitesindeki iletişim sayfasında yayımlanır.
                Ziyaretten önce bu bilgileri oradan kontrol etmenizi öneririz.
              </p>
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h3 className="font-semibold text-ink">
                  İstanbul Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a
                      href="https://istanbul.csb.gov.tr/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Resmi web sitesi (istanbul.csb.gov.tr)
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a
                      href="https://istanbul.csb.gov.tr/iletisim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Güncel adres ve telefon (resmi iletişim sayfası)
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a
                      href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      e-Devlet Riskli Yapı Tespiti hizmeti
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Kentsel dönüşümde her soru aynı kuruma ait değildir. Kira yardımı ve devlet destekleri hakkında
                Bakanlığın İstanbul&apos;daki{" "}
                <a
                  href="https://istanbulakdm.csb.gov.tr/kira-yardimi-104466"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  kira yardımı bilgilendirmesine
                </a>{" "}
                ve{" "}
                <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Kentsel Dönüşüm Başkanlığı
                </a>{" "}
                sitesine bakabilirsiniz. Şehir genelinde bilgi ve yönlendirme için{" "}
                <a href="https://kentseldonusum.ibb.istanbul/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  İBB Kentsel Dönüşüm
                </a>{" "}
                kaynakları, ilçe ölçeğindeki işlemler için ise belediyelerin kentsel dönüşüm birimleri vardır. Bakırköy
                için resmi birimin bilgilerini{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda topladık.
              </p>
              <p>
                Kuruma gitmeden önce binanın açık adresini, ada ve parsel bilgisini, tapu kayıtlarını ve varsa önceki
                teknik raporları hazırlamanız işinizi hızlandırır. Tespit sonrasında malikler arsa payları oranında salt
                çoğunlukla karar alabilir; bu konuyu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda açıkladık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Hacıosmanoğlu Yapı 1984&apos;te İrfan Cem Hacıosmanoğlu tarafından kuruldu. 2010&apos;a kadar Bağcılar,
                Güneşli ve Güngören&apos;de dönüşüm projeleri yürüttük; 2010&apos;dan bu yana Bakırköy&apos;deyiz.
                Kartaltepe&apos;deki İncirli Caddesi No:16&apos;da yer alan Defne Apartmanı 2023&apos;te teslim edildi.{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki binamızın
                </Link>{" "}
                inşaatı sürüyor. Diğer çalışmalarımız{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi tespit ve kararlar tamamlandığında yüklenici firmayla sözleşme imzalanır, proje ve ruhsat süreci
                başlar. Bizimle çalıştığınızda önce binanıza gelip ücretsiz keşif yapıyor, ardından kat karşılığı veya
                nakit anlaşma seçeneklerini anlatıyoruz. Ruhsat, yıkım, inşaat ve anahtar teslimi aşamalarında ilerlemeyi
                fotoğraflarla paylaşıyoruz. Süre; binanın büyüklüğüne, maliklerin anlaşmasına ve izinlere bağlıdır, bu
                yüzden takvimi keşiften sonra belirleyip sözleşmeye yazıyoruz. Başvurudan teslime ayrıntılar için{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                ve{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfalarımıza göz atabilirsiniz.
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
              Resmi süreçten sonra yanınızdayız
            </h2>
            <p className="mt-4 text-porcelain/75">
              Binanız için hangi adımın sırada olduğunu birlikte konuşalım. Arayın veya WhatsApp&apos;tan yazın;
              ücretsiz keşif için randevunuzu belirleyelim.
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
