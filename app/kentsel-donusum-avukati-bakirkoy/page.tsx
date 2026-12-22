import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-avukati-bakirkoy";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm Avukatı Bakırköy";
const DESCRIPTION =
  "Bakırköy'de kentsel dönüşüm avukatına hangi konularda danışılır, görüşmeye hangi belgelerle gidilir ve yapı firması olarak sürecin hangi kısmını üstleniyoruz.";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm Avukatı Bakırköy | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm Avukatı Bakırköy | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Hacıosmanoğlu Yapı avukatlık hizmeti veriyor mu?",
    a: "Hayır. Biz Bakırköy'de kentsel dönüşüm projeleri yürüten bir yapı firmasıyız ve hukuki danışmanlık vermiyoruz. Hukuki konularda kendi seçeceğiniz bir avukatla çalışmanızı öneririz; biz binanızın keşfi, anlaşma, ruhsat, yıkım ve inşaat aşamalarında yanınızda oluruz.",
  },
  {
    q: "Müteahhitle sözleşme imzalamadan önce avukata göstermeli miyim?",
    a: "Evet, öneririz. Paylaşım oranı, teslim tarihi, gecikme halinde ödenecek bedel, teminat ve tapu devrinin aşamalara bağlanması gibi maddeler maliklerin en önemli güvencesidir. Bizimle çalışan maliklerin sözleşmeyi kendi avukatlarına inceletmesini olağan karşılıyoruz.",
  },
  {
    q: "Binadaki bazı malikler karara katılmazsa ne olur?",
    a: "2023 değişikliğiyle riskli yapılarda uygulama kararı, maliklerin arsa payları oranında salt çoğunluğuyla alınabiliyor. Karara katılmayan maliklerin durumu kanundaki usule göre yürür. Binanıza özgü sonuçları bir avukatla değerlendirmeniz en sağlıklısıdır.",
  },
  {
    q: "Avukatla görüşmeden önce sizinle de görüşebilir miyim?",
    a: "Elbette. Ücretsiz keşifte binanızı yerinde inceliyor, kat karşılığı ve nakit anlaşma seçeneklerini anlatıyoruz. Böylece avukatınıza somut bir teklif ve proje üzerinden soru sorabilirsiniz.",
  },
];

export default async function KentselDonusumAvukatiBakirkoyPage() {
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
      areaServed: "Bakırköy, İstanbul",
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
            <SectionEyebrow>Bakırköy</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Kentsel Dönüşüm Avukatı Bakırköy
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binası için kentsel dönüşüm avukatı Bakırköy&apos;de arayan maliklerin aklındaki soru çoğu zaman aynıdır:
              Haklarımı nasıl korurum? Bu sayfada hangi konularda hukuki destek almanın faydalı olduğunu, avukatla
              görüşmeye nasıl hazırlanacağınızı ve bir yapı firması olarak sürecin hangi kısmında yanınızda olduğumuzu
              açıkça anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir hukuk bürosu değildir ve avukatlık hizmeti vermez. Bakırköy&apos;de kentsel
              dönüşüm projeleri yürüten özel bir yapı firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy için kentsel dönüşüm avukatı: hangi konularda gerekir?
              </h2>
              <p>
                Dönüşüm yalnızca yıkım ve inşaattan ibaret değildir; mülkiyet hakları, arsa payları ve yükleniciyle
                yapılan sözleşme de işin parçasıdır. Malikler en çok şu başlıklarda bir avukatın görüşüne ihtiyaç duyar:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Kat malikleri toplantısında alınacak karar ve karara katılmayan maliklerin durumu</li>
                <li>Yeni binada hangi malike hangi bağımsız bölümün verileceği</li>
                <li>Yükleniciyle imzalanacak kat karşılığı ya da nakit anlaşma sözleşmesi</li>
                <li>Teslim gecikirse ödenecek bedel, teminat ve fesih koşulları</li>
                <li>Riskli yapı tespitine itiraz gibi resmi süreçler</li>
              </ul>
              <p>
                Her bina ve her mülkiyet yapısı farklı olduğu için genel bilgiler yol gösterir ama kesin yanıtı
                binanızın belgeleri üzerinden bir avukat verir. Konuyla ilgili mevzuata (6306 sayılı Kanun ve uygulama
                yönetmeliği){" "}
                <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  mevzuat.gov.tr
                </a>{" "}
                üzerinden ulaşabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Bakırköy&apos;deki binalarda en sık konuşulan konu, maliklerin ortak karara varmasıdır. 2023
                değişikliğiyle riskli yapılarda kararın kişi sayısına göre değil, arsa payları oranında salt çoğunlukla
                alınabildiğini anlatan{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımız, avukatınızla görüşmeden önce iyi bir başlangıç olur. Resmi riskli yapı tespiti ise Bakanlık
                tarafından lisanslandırılmış kuruluşlarca yapılır; başvuruya{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden de ulaşılabilir.
              </p>
              <p>
                Avukatla görüşmeye giderken binanın açık adresini, tapu bilgilerini, varsa riskli yapı raporunu ve
                elinizdeki sözleşme taslağını yanınıza almanız görüşmeyi verimli kılar. Başvurudan teslime tüm adımları{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Yapı firması olarak bizim rolümüz
              </h2>
              <p>
                1984&apos;ten bu yana inşaat yapan, 2010&apos;dan bu yana işlerini Bakırköy&apos;de yoğunlaştıran bir
                aile firmasıyız. Sözleşmelerimizi şeffaf şekilde hazırlıyor, maddeleri maliklerle birlikte tek tek
                gözden geçiriyoruz. Malikin kendi avukatının sözleşmeyi incelemesini sürecin doğal bir parçası olarak
                görüyoruz. İmzadan önce bakılması gereken başlıkları{" "}
                <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                  kat karşılığı sözleşmesinde dikkat edilecek 10 madde
                </Link>{" "}
                yazımızda topladık. Birden fazla firmadan teklif aldıysanız{" "}
                <Link href="/muteahhit-secimi-ve-teklif-karsilastirma" className={linkClass}>
                  müteahhit tekliflerini nasıl karşılaştıracağınızı
                </Link>{" "}
                ayrı bir sayfada anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                İncirli Caddesi No:16&apos;daki Defne Apartmanı&apos;nı ve Zuhuratbaba Mahallesi Zümrütbahçe Sokak
                No:11&apos;deki Mine Apartmanı&apos;nı 2023&apos;te, Yeni İncirli Yolu No:23&apos;teki Mine
                Apartmanı&apos;nı ise 2020&apos;de hak sahiplerine teslim ettik.{" "}
                <Link href="/projeler/bakirkoy-yuce-tarla-cad-makkas" className={linkClass}>
                  Yüce Tarla Caddesi&apos;ndeki Makkas binamızı
                </Link>{" "}
                da tamamlayarak teslim ettik.{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki binamızın
                </Link>{" "}
                inşaatı sürüyor. Tüm binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Süreç ücretsiz keşifle başlar; ardından zemin etüdü, kat karşılığı veya nakit anlaşma, ruhsat ve
                yıkım, inşaat ve anahtar teslimi gelir. Hukuki inceleme en çok anlaşma aşamasında, sözleşme imzalanmadan
                önce önem kazanır. Toplam süre binanın büyüklüğüne, maliklerin anlaşmasına ve ruhsat işlemlerine bağlı
                olduğu için net takvimi keşiften sonra çıkarıyor ve sözleşmeye yazıyoruz. İstanbul genelindeki
                çalışmalarımız için{" "}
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
              Avukatınıza somut bir proje ve teklif üzerinden danışabilmeniz için önce binanızı yerinde inceleyelim.
              Arayın veya WhatsApp&apos;tan yazın; keşif randevunuzu birlikte belirleyelim.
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
