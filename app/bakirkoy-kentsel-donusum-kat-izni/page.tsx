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
  "Bakırköy'de kentsel dönüşümde yeni binanın kaç katlı olacağı nasıl belirlenir, imar durumu ve ruhsat süreci nasıl işler, nelere dikkat edilmeli.";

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
    q: "Kentsel dönüşüme giren binaya otomatik olarak ek kat izni verilir mi?",
    a: "Dönüşüm kararı tek başına ek kat hakkı anlamına gelmez. Yeni binanın kat sayısı ve yüksekliği, parselin imar planı ve plan notlarına göre belirlenir. Bu nedenle her parselin durumu ayrı ayrı incelenmelidir.",
  },
  {
    q: "Binamın kaç katlı yapılabileceğini nereden öğrenebilirim?",
    a: "Parselinize ait imar durumu belediyeden öğrenilir. Bakırköy'deki binalar için Bakırköy Belediyesi'nin ilgili birimlerine başvurabilirsiniz. Ücretsiz keşifte bu bilgiyi sizinle birlikte değerlendiriyoruz.",
  },
  {
    q: "Kat izni ile yapı ruhsatı aynı şey mi?",
    a: "Hayır. İmar durumu, parselde neye izin verildiğini gösterir. Yapı ruhsatı ise bu koşullara uygun hazırlanan projelerin onaylanmasından sonra alınır ve inşaat ancak ruhsatla başlayabilir.",
  },
  {
    q: "Kat sayısı kat karşılığı anlaşmayı nasıl etkiler?",
    a: "Yapılabilecek toplam inşaat alanı, maliklere düşecek bağımsız bölümleri ve anlaşma modelini doğrudan etkiler. Bu yüzden kat karşılığı veya nakit anlaşma seçeneğini imar durumu netleştikten sonra birlikte belirliyoruz.",
  },
];

export default async function BakirkoyKentselDonusumKatIzniPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: TITLE,
      description: DESCRIPTION,
      url: `${siteUrl}${PATH}`,
      areaServed: "Bakırköy, İstanbul",
      provider: { "@type": "GeneralContractor", name: contact.companyName, url: siteUrl },
    },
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
              Bakırköy kentsel dönüşüm kat izni, binası yenilenecek maliklerin en çok merak ettiği konuların başında
              gelir: Yeni bina kaç katlı olacak, ek kat yapılabilir mi, bu hakkı kim belirliyor? Bu sayfada kat
              sayısının nasıl belirlendiğini, hangi belgelerin önemli olduğunu ve süreçte nelere dikkat etmeniz
              gerektiğini sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; imar durumu ve ruhsat kararlarını ilgili belediye ve
              kurumlar verir. Biz Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir yapı firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy&apos;de kat izni nasıl belirlenir?
              </h2>
              <p>
                Kentsel dönüşümde yeni binanın kaç katlı olacağını müteahhit ya da malikler kendi başına seçemez. Kat
                sayısı, bina yüksekliği ve yapılabilecek toplam inşaat alanı, parselin bağlı olduğu imar planı ve plan
                notlarıyla belirlenir. Bu bilgiler parsele ait imar durumunda yer alır ve belediyeden öğrenilir.
              </p>
              <p>
                Dönüşüm kararı, tek başına ek kat hakkı anlamına gelmez. Bu nedenle &quot;komşu bina şu kadar katlı
                yapıldı, bizimki de öyle olur&quot; düşüncesiyle hareket etmek yanıltıcı olabilir. Aynı sokakta bile
                parsellerin imar koşulları farklı olabilir; her bina kendi parselinin durumuna göre değerlendirilmelidir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Bakırköy&apos;deki binalar için imar ve kentsel dönüşüm işlemlerinde muhatap Bakırköy
                  Belediyesi&apos;dir. Müdürlüğün iletişim bilgilerini{" "}
                  <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                    Bakırköy Kentsel Dönüşüm Müdürlüğü
                  </Link>{" "}
                  sayfamızda derledik.
                </li>
                <li>
                  Kat sayısının yanında otopark, yangın güvenliği ve güncel yapı yönetmelikleri de projeyi belirler.
                  Mimari proje bu koşulların hepsine birlikte uymalıdır.
                </li>
                <li>
                  Yapılabilecek inşaat alanı, kat karşılığı anlaşmada maliklere düşecek bağımsız bölümleri doğrudan
                  etkiler. Anlaşmayı imar durumu netleşmeden kesinleştirmemek gerekir. Çatı katında oluşabilecek alanın
                  da imar koşullarına bağlı olduğunu{" "}
                  <Link href="/kentsel-donusumde-mansart-cati" className={linkClass}>
                    kentsel dönüşümde mansart çatı
                  </Link>{" "}
                  yazımızda anlattık.
                </li>
                <li>
                  Resmi bilgiler için yalnızca ilgili kurumların sayfalarına güvenin:{" "}
                  <a
                    href="https://www.bakirkoy.bel.tr/tr/mudurluk/kentsel-donusum-mudurlugu/iletisim"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü
                  </a>
                  ,{" "}
                  <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Kentsel Dönüşüm Başkanlığı
                  </a>{" "}
                  ve 6306 sayılı Kanun için{" "}
                  <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    mevzuat.gov.tr
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Hacıosmanoğlu Yapı 1984&apos;ten bu yana inşaat yapan bir aile firmasıdır; 2010&apos;dan bu yana
                çalışmalarımızı Bakırköy&apos;de yoğunlaştırıyoruz. Ofisimiz Bakırköy Kartaltepe&apos;de, İncirli
                Caddesi üzerindedir. Bölgede tamamladığımız ve devam eden binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamızda inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Ücretsiz keşif: binayı yerinde inceler, ön değerlendirmeyi paylaşırız.</li>
                <li>Parselin imar durumunun belediyeden öğrenilmesi ve yapılabilecek kat sayısının netleşmesi</li>
                <li>Kat maliklerinin karar alması ve kat karşılığı ya da nakit anlaşmanın yapılması</li>
                <li>Zemin etüdü, mimari ve mühendislik projelerinin hazırlanması</li>
                <li>Projelerin onaylanması ve yapı ruhsatının alınması, ardından yıkım ve inşaat</li>
              </ol>
              <p>
                Süre; binanın büyüklüğüne, maliklerin karar sürecine ve ruhsat aşamasına göre değişir. Bu yüzden
                takvimi her projede sözleşmeyle birlikte netleştiriyoruz. Maliklerin karar alırken hangi çoğunluğa
                ihtiyaç duyduğunu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda, tüm aşamaları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda anlattık. İstanbul genelindeki çalışma şeklimiz için{" "}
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
              Binanızın kat durumunu birlikte değerlendirelim
            </h2>
            <p className="mt-4 text-porcelain/75">
              Bakırköy kentsel dönüşüm kat izni konusunda binanıza özel bir değerlendirme için önce binanızı yerinde
              inceleyelim. Hemen arayın veya WhatsApp&apos;tan yazın; ücretsiz keşif randevunuzu birlikte belirleyelim.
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
