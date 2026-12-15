import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul-yarisi-bizden";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm İstanbul Yarısı Bizden";
const DESCRIPTION =
  "İstanbul'da Yarısı Bizden kampanyasını araştıran malikler için: resmi bilgiye nereden ulaşılır, binanız için hangi adımlar atılır ve bizim rolümüz.";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm İstanbul Yarısı Bizden | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm İstanbul Yarısı Bizden | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Yarısı Bizden kampanyasına başvuruyu Hacıosmanoğlu Yapı mı alıyor?",
    a: "Hayır. Kampanya bir devlet desteğidir; başvuru, değerlendirme ve ödeme kararları ilgili resmi kurumlara aittir. Biz özel bir yapı firmasıyız ve kamu adına başvuru almıyoruz. Binanızın keşfi, anlaşma, ruhsat, yıkım ve inşaat aşamalarında yanınızda oluruz.",
  },
  {
    q: "Destek tutarları ve başvuru koşulları nelerdir?",
    a: "Tutarlar, kimlerin yararlanabileceği ve başvuru süreleri resmi kurumlarca belirlenir ve zaman içinde değişebilir. Bu yüzden sayfamızda rakam vermiyoruz; en güncel bilgiyi Bakanlığın ve Kentsel Dönüşüm Başkanlığının resmi kanallarından almanızı öneririz.",
  },
  {
    q: "Binamın riskli olup olmadığını nasıl öğrenirim?",
    a: "Resmi riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kuruluşlarca yapılır ve ilgili hizmete e-Devlet üzerinden ulaşılabilir. Ön bilgi almak isterseniz 'Binam riskli mi?' sayfamızdan bize ulaşabilirsiniz.",
  },
  {
    q: "Malikler arasında anlaşma nasıl sağlanır?",
    a: "Riskli yapılarda uygulama kararı, 2023 değişikliğiyle maliklerin arsa payları oranında salt çoğunluğuyla alınabiliyor. Ayrıntıları salt çoğunluk kuralı yazımızda anlattık; binanıza özgü hukuki sorular için bir avukata danışmanızı öneririz.",
  },
];

export default async function KentselDonusumIstanbulYarisiBizdenPage() {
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
              Kentsel Dönüşüm İstanbul Yarısı Bizden
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              &ldquo;Kentsel dönüşüm İstanbul Yarısı Bizden&rdquo; diye arama yapan malikler genellikle iki şeyi merak
              eder: Devlet desteğinden yararlanabilir miyim ve binamın dönüşümü nasıl başlar? Bu sayfada resmi bilgiye
              nereden ulaşabileceğinizi, başvurudan önce binanız için hangi hazırlıkları yapabileceğinizi ve bir yapı
              firması olarak sürecin hangi kısmında yanınızda olduğumuzu sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; kampanya başvurusu almaz ve destek kararı vermez.
              İstanbul&apos;da, ağırlıklı olarak Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir yapı
              firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da Yarısı Bizden kampanyası hakkında bilmeniz gerekenler
              </h2>
              <p>
                Yarısı Bizden, adından da anlaşılacağı gibi İstanbul&apos;daki dönüşüm maliyetinin bir kısmının devlet
                desteğiyle karşılanmasını amaçlayan bir kampanya olarak duyuruldu. Desteğin tutarı, kimlerin
                yararlanabileceği, hangi belgelerin istendiği ve başvuru süreleri resmi kurumlarca belirlenir ve
                değişebilir. Bu nedenle burada rakam ya da tarih vermiyor, güncel bilgiyi doğrudan resmi kaynaklardan
                almanızı öneriyoruz:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Kentsel Dönüşüm Başkanlığı
                  </a>
                </li>
                <li>
                  <a
                    href="https://kentseldonusum.ibb.istanbul/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    İBB Kentsel Dönüşüm
                  </a>
                </li>
                <li>
                  <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    6306 sayılı Kanun ve uygulama yönetmeliği (mevzuat.gov.tr)
                  </a>
                </li>
              </ul>
              <p>
                Kampanyanın dışında da 6306 sayılı Kanun kapsamında kira yardımı, kredi faiz desteği ve harç
                muafiyetleri gibi destekler bulunabilir. Bunların genel çerçevesini{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızın devlet destekleri bölümünde topladık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Destek başvurusu düşünen maliklerin önce iki konuyu netleştirmesi işini kolaylaştırır: binanın riskli
                yapı durumu ve maliklerin ortak kararı. Resmi riskli yapı tespiti, Bakanlık tarafından
                lisanslandırılmış kuruluşlarca yapılır; ilgili hizmete{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden ulaşılabilir. Tespitin adımlarını{" "}
                <Link href="/blog/riskli-yapi-tespiti-nasil-yapilir" className={linkClass}>
                  riskli yapı tespiti nasıl yapılır
                </Link>{" "}
                yazımızda anlattık.
              </p>
              <p>
                Ortak karar için ise 2023 değişikliği önemlidir: riskli yapılarda uygulama kararı artık arsa payları
                oranında salt çoğunlukla alınabiliyor. Konuyu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda örneklerle açıkladık. Bakırköy&apos;deki binalar için hangi kurumla görüşüleceğini merak
                ediyorsanız{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamıza da bakabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;ten bu yana inşaat yapan bir aile firmasıyız ve 2010&apos;dan bu yana çalışmalarımızı
                Bakırköy&apos;de yoğunlaştırdık. 2023&apos;te İncirli Caddesi&apos;ndeki Defne Apartmanı ile
                Zuhuratbaba Mahallesi&apos;ndeki Mine Apartmanı&apos;nı, 2020&apos;de ise Yeni İncirli Yolu&apos;ndaki
                Mine Apartmanı&apos;nı hak sahiplerine teslim ettik. Şu anda{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesinde
                </Link>{" "}
                yeni bir binanın inşaatını sürdürüyoruz. Tamamlanan ve devam eden işlerimizin tamamı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Bizimle süreç ücretsiz keşifle başlar. Ardından zemin etüdü, kat karşılığı ya da nakit anlaşma, ruhsat
                ve yıkım, inşaat ve anahtar teslimi gelir. Bir devlet desteğinden yararlanmayı planlıyorsanız, başvuru
                ve uygunluk kararı resmi kurumlarda ilerlerken teknik hazırlık ve anlaşma tarafını sizinle birlikte
                yürütebiliriz. Toplam süre binanın büyüklüğüne, maliklerin anlaşmasına ve ruhsat işlemlerine bağlıdır;
                net takvimi keşiften sonra çıkarıp sözleşmeye yazıyoruz. İstanbul genelindeki çalışma yaklaşımımız için{" "}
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
              Binanız için ücretsiz keşif
            </h2>
            <p className="mt-4 text-porcelain/75">
              Destek başvurusu öncesinde ya da sonrasında binanızı yerinde inceleyip size somut bir yol haritası
              çıkaralım. Hemen arayın veya WhatsApp&apos;tan yazın; keşif randevunuzu birlikte belirleyelim.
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
