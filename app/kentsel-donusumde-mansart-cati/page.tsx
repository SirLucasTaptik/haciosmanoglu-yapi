import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusumde-mansart-cati";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşümde Mansart Çatı";
const DESCRIPTION =
  "Kentsel dönüşümde mansart çatı nedir, yapılıp yapılamayacağı neye göre belirlenir, çatı katı dairesi için nelere dikkat edilmeli; sade bir rehber.";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşümde Mansart Çatı | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşümde Mansart Çatı | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Mansart çatı nedir?",
    a: "Mansart çatı, her cephesinde iki farklı eğimi olan bir çatı biçimidir: alt bölüm dike yakın, üst bölüm daha yatıktır. Bu sayede çatının altında, normal bir beşik çatıya göre daha kullanışlı bir yaşam alanı oluşur.",
  },
  {
    q: "Kentsel dönüşümde her binaya mansart çatı yapılabilir mi?",
    a: "Hayır. Çatının biçimi ve çatı katında nasıl bir alan oluşturulabileceği, parselin imar planı, plan notları ve yürürlükteki imar yönetmeliğine göre belirlenir. Dönüşüm kararı tek başına bu hakkı vermez; her parsel ayrı incelenmelidir.",
  },
  {
    q: "Mansart çatı yapılıp yapılamayacağını nereden öğrenebilirim?",
    a: "Parselinize ait imar durumu ve plan notları ilgili belediyeden öğrenilir. Ücretsiz keşifte binanızı yerinde inceler, imar durumuyla birlikte çatı seçeneklerini sizinle değerlendiririz.",
  },
  {
    q: "Çatı katındaki alan kat karşılığı anlaşmayı etkiler mi?",
    a: "Evet, etkileyebilir. Çatı katında oluşacak kullanılabilir alan, yeni binadaki bağımsız bölümlerin büyüklüğünü ve paylaşımını değiştirebilir. Bu yüzden anlaşmayı, imar durumu ve mimari proje netleştikten sonra kesinleştirmek gerekir.",
  },
];

export default async function KentselDonusumdeMansartCatiPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      mainEntityOfPage: `${siteUrl}${PATH}`,
      author: { "@type": "Organization", name: contact.companyName, url: siteUrl },
      publisher: { "@type": "Organization", name: contact.companyName, url: siteUrl },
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
            <SectionEyebrow>Rehber</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Kentsel Dönüşümde Mansart Çatı
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşümde mansart çatı, binası yenilenecek maliklerin sıkça sorduğu konulardan biridir: Yeni
              binanın çatısı nasıl olacak, çatı katında yaşanabilir bir daire çıkar mı, bunu kim belirler? Bu sayfada
              mansart çatının ne olduğunu, yapılıp yapılamayacağının neye bağlı olduğunu ve süreçte nelere dikkat
              etmeniz gerektiğini sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Çatı biçimine ve ruhsata ilişkin kararları belediye ve ilgili kurumlar verir. Hacıosmanoğlu Yapı
              bir kamu kurumu değil, Bakırköy&apos;de kentsel dönüşüm projeleri yapan özel bir yapı firmasıdır.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Mansart çatı, her cephesinde iki ayrı eğimi olan bir çatı biçimidir. Alt bölüm dike yakın, üst bölüm
                ise daha yatıktır. Bu biçim sayesinde çatının altında, klasik beşik çatıya göre daha yüksek tavanlı ve
                daha kullanışlı bir alan oluşur. Ancak yeni binanızda böyle bir çatı yapılıp yapılamayacağını ne
                malikler ne de müteahhit kendi başına seçebilir: bunu parselin imar planı, plan notları ve yürürlükteki
                imar yönetmeliği belirler.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>Binası kentsel dönüşüme girecek ve yeni binanın çatı katını merak eden kat malikleri</li>
                <li>Kat karşılığı anlaşmada çatı katındaki alanın nasıl paylaşılacağını öğrenmek isteyenler</li>
                <li>Yeni binada çatı katı dairesi almayı düşünen malikler</li>
              </ul>
              <p>
                Çatı katında oluşacak alan, yeni binadaki bağımsız bölümlerin büyüklüğünü ve paylaşımını
                etkileyebilir. Bu nedenle konu yalnızca bir görünüm tercihi değil, anlaşmanın da bir parçasıdır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Ücretsiz keşif: binanızı yerinde görür, çatı ve kat durumuyla ilgili ilk görüşümüzü paylaşırız.</li>
                <li>Parselin imar durumunun ve plan notlarının belediyeden öğrenilmesi</li>
                <li>Çatı biçimi ve çatı katında oluşabilecek alanın mimari olarak değerlendirilmesi</li>
                <li>Kat maliklerinin karar alması ve kat karşılığı ya da nakit anlaşmanın yapılması</li>
                <li>Zemin etüdü, mimari ve mühendislik projelerinin hazırlanması, ruhsatın alınması</li>
                <li>Yıkım ve inşaat; çatının projesine uygun olarak yapılması</li>
              </ol>
              <p>
                Dönüşüm kararını kat malikleri alır; gereken çoğunluğu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda, dönüşümün bütün adımlarını ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz. İstanbul genelinde nasıl çalıştığımızı merak ediyorsanız{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasını okuyabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Gerekli belgeler ve resmi kaynaklar
              </h2>
              <p>
                Çatı konusunda en önemli belge, parselinize ait imar durumudur. Çatı biçimi, kat sayısı ve bina
                yüksekliği bu belgede ve plan notlarında yer alan koşullara göre şekillenir. Bakırköy&apos;deki binalar
                için muhatap Bakırköy Belediyesi&apos;dir; müdürlüğün iletişim bilgilerini{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda derledik.
              </p>
              <p>
                Resmi bilgiler için yalnızca ilgili kurumların sayfalarına güvenin:{" "}
                <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Kentsel Dönüşüm Başkanlığı
                </a>{" "}
                ve 6306 sayılı Kanun ile imar mevzuatı için{" "}
                <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  mevzuat.gov.tr
                </a>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  &quot;Komşu binada mansart çatı yapıldı, bizimkinde de olur&quot; diye düşünmek. Aynı sokakta bile
                  parsellerin imar koşulları farklı olabilir.
                </li>
                <li>
                  Kat karşılığı anlaşmayı, çatı katında ne kadar alan oluşacağı netleşmeden kesinleştirmek.
                </li>
                <li>
                  Çatıyı yalnızca görünüm olarak düşünüp yalıtım, su tahliyesi ve taşıyıcı sistem gibi binanın
                  ömrünü etkileyen detayları göz ardı etmek.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Çatıda kullandığımız malzemeler</h2>
              <p>
                Projelerimizde çatı konstrüksiyonunu çelikten yapıyoruz. Yalıtımda 10 cm taşyünü üzerine 15 mm OSB ve
                Tyvek nem bariyeri, kiremitte Kılıçoğlu kullanıyoruz. Yağmur suyu gizli dere ile tahliye ediliyor, çatı
                dereleri CTP malzemeden yapılıyor. Çatı katı dairelerinin yanındaki çatı aralarını da aydınlatıyoruz.
                Tüm teknik detayları{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Profesyonel destek almak</h2>
              <p>
                Çatı kararı; imar durumu, mimari proje ve maliklerle yapılan anlaşma birlikte düşünüldüğünde doğru
                verilir. 1984&apos;ten beri inşaat yapan bir aile firması olarak bu süreci, 2010&apos;dan bu yana
                ağırlıklı olarak Bakırköy&apos;de yürütüyoruz. Kartaltepe&apos;deki ofisimizde görüşebilir, bölgedeki
                binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamızda görebilirsiniz.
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
              Binanızın çatı seçeneklerini birlikte değerlendirelim
            </h2>
            <p className="mt-4 text-porcelain/75">
              Yeni binanızda mansart çatı mümkün mü, çatı katında nasıl bir alan oluşur? Önce binanızı yerinde
              görelim, sonra seçenekleri birlikte konuşalım. Hemen arayın ya da WhatsApp&apos;tan yazın; ücretsiz keşif
              için gün belirleyelim.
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
