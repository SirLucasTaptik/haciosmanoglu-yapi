import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/bakirkoy-kentsel-donusum-kat-izni";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy Kentsel Dönüşüm Kat İzni";
const DESCRIPTION =
  "Bakırköy'de kentsel dönüşümde yeni binanın kaç katlı olacağı nasıl belirlenir? İmar durumu, ruhsat süreci ve keşifte neye baktığımızı anlatıyoruz.";

export const metadata: Metadata = {
  title: { absolute: "Bakırköy Kentsel Dönüşüm Kat İzni | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Bakırköy Kentsel Dönüşüm Kat İzni | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Kentsel dönüşümde binamın kat sayısı kendiliğinden artar mı?",
    a: "Bunu her bina için genelleyerek söylemek doğru olmaz. Yeni binada kaç kat yapılabileceği, parselin imar durumuna, plan notlarına ve güncel yapı mevzuatına göre belirlenir. Bu yüzden önce parselin imar bilgisini inceliyoruz.",
  },
  {
    q: "Binamın imar durumunu nereden öğrenebilirim?",
    a: "Parselin imar durumu ilgili belediyeden öğrenilir; Bakırköy'deki binalar için muhatap Bakırköy Belediyesi'dir. Ücretsiz keşifte ada ve parsel bilgisiyle bu incelemeyi sizin adınıza da yapıyoruz.",
  },
  {
    q: "Kat izni, kat karşılığı oranını etkiler mi?",
    a: "Evet. Yeni binada çıkacak toplam alan ve bağımsız bölüm sayısı, maliklere verilecek daire paylaşımını doğrudan etkiler. Bu yüzden kat karşılığı teklifimizi imar durumunu inceledikten sonra hazırlıyoruz.",
  },
  {
    q: "Ruhsat alınmadan inşaata başlanır mı?",
    a: "Hayır. Mimari ve mühendislik projeleri hazırlanıp yapı ruhsatı alındıktan sonra yıkım ve inşaat aşamasına geçilir. Ruhsat sürecini maliklerle paylaşarak biz yürütüyoruz.",
  },
];

export default async function BakirkoyKentselDonusumKatIzniPage() {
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
              Bakırköy Kentsel Dönüşüm Kat İzni
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Bakırköy kentsel dönüşüm kat izni konusunu araştıran maliklerin ilk sorusu genellikle şudur: Yeni
              binamız kaç katlı olacak ve bu, bize düşecek daireleri nasıl etkiler? Bu sayfada kat sayısının neye göre
              belirlendiğini, sürecin hangi aşamasında netleştiğini ve keşifte binanız için neyi incelediğimizi sade bir
              dille anlatıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy için kentsel dönüşümde kat izni neye göre belirlenir?
              </h2>
              <p>
                Dönüşümle yenilenecek bir binada kaç kat yapılabileceğini müteahhit ya da malikler kendi başına
                belirlemez. Belirleyici olan, binanın bulunduğu parselin imar durumu ve ilgili plan notlarıdır. Proje
                hazırlanırken şu başlıklar birlikte değerlendirilir:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Parselin imar durumu ve plan notlarında tanımlanan yapılaşma hakları</li>
                <li>Belediyenin imar koşulları ve güncel yapı mevzuatı</li>
                <li>Otopark ve yangın güvenliği gibi zorunlu proje şartları</li>
                <li>Zemin etüdü sonuçları ve yapının taşıyıcı sistemi</li>
              </ul>
              <p>
                Bu bilgiler netleşmeden verilen &quot;şu kadar kat çıkar&quot; sözü güvenilir değildir. Kesin kat
                adedi, mimari proje onaylanıp yapı ruhsatı alındığında belli olur. Kentsel dönüşümle ilgili mevzuata
                (6306 sayılı Kanun ve uygulama yönetmeliği){" "}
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
                Bakırköy&apos;deki binalar için imar ve ruhsat işlemlerinde muhatap{" "}
                <a href="https://www.bakirkoy.bel.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Bakırköy Belediyesi
                </a>
                &apos;dir. Aynı sokaktaki iki parselin bile imar durumu farklı olabileceği için komşu binada yapılan kat
                sayısını kendi binanız için örnek almamanızı öneririz. Belediyedeki birimler ve başvuru adımları için{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamıza göz atabilirsiniz.
              </p>
              <p>
                Kat izni, maliklerin vereceği karar açısından da önemlidir; çünkü yeni binadaki daire sayısı paylaşım
                oranını belirler. Riskli yapılarda kararın arsa payları oranında nasıl alındığını{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda, başvurudan teslime tüm adımları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;ten bu yana inşaat yapan bir aile firmasıyız ve 2010&apos;dan bu yana Bakırköy&apos;deki
                kentsel dönüşüm projelerine odaklanıyoruz. Kartaltepe Mahallesi 936 Ada 182 Parsel&apos;deki projemiz
                için yapı ruhsatını 03.12.2026 tarihinde aldık; Zuhuratbaba ve Kartaltepe mahallelerindeki diğer
                binalarımızda ruhsat işlemleri devam ediyor. Teslim ettiğimiz ve süren tüm binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Ücretsiz keşifte binanızı yerinde görüyor, ada ve parsel bilgisiyle imar durumunu inceliyoruz. Ardından
                zemin etüdü, kat karşılığı veya nakit anlaşma, mimari proje ve ruhsat, yıkım, inşaat ve anahtar teslimi
                gelir. Ruhsat süresi belediye işlemlerine, toplam süre ise binanın büyüklüğüne ve maliklerin anlaşmasına
                bağlıdır; bu yüzden net takvimi keşiften sonra çıkarıyor ve sözleşmeye yazıyoruz. İstanbul genelindeki
                çalışmalarımız için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasını ziyaret edebilirsiniz.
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
              Binanızın imar durumunu birlikte inceleyelim
            </h2>
            <p className="mt-4 text-porcelain/75">
              Binanızda kaç kat yapılabileceğini ve size uygun anlaşma modelini ücretsiz keşifte birlikte
              değerlendirelim. Arayın veya WhatsApp&apos;tan yazın; keşif randevunuzu belirleyelim.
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
