import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/bakirkoy-muteahhit-hizmetlerinde-guvenin-ve-kalitenin-adresi";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy Müteahhit Hizmetlerinde Güvenin ve Kalitenin Adresi";
const DESCRIPTION =
  "Bakırköy'de müteahhit arayan maliklere: 1984'ten beri süren tecrübe, yazılı teknik şartname, Bakırköy'de teslim edilen binalar ve ücretsiz keşif.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | HACIOSMANOĞLU YAPI` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: `${TITLE} | HACIOSMANOĞLU YAPI`,
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Bakırköy'de bir müteahhidin güvenilir olup olmadığını nasıl anlarım?",
    a: "En sağlam ölçüt, firmanın aynı ilçede teslim ettiği binalardır. Bitmiş binaları yerinde görmenizi, oturan maliklerle konuşmanızı ve sözleşmeye eklenecek teknik şartnameyi imzadan önce okumanızı öneririz. Bakırköy'deki işlerimizi projeler sayfamızda adresleriyle paylaşıyoruz.",
  },
  {
    q: "Binamızda hangi malzemelerin kullanılacağını önceden bilebilir miyiz?",
    a: "Evet. Kat karşılığı sözleşmelerimizde beton, yalıtım, cephe, pencere, mutfak ve banyo gibi kalemler teknik şartname olarak yer alır. Bu kalemlerin özetini Yapı Kalitemiz sayfamızda bulabilirsiniz.",
  },
  {
    q: "Kat karşılığı mı, nakit anlaşma mı daha uygun?",
    a: "Kat karşılığında inşaat giderlerini firmamız üstlenir ve malikler yeni binada belirlenen oranda bağımsız bölüm sahibi olur; nakit modelde inşaat bedelini malikler karşılar. Hangisinin uygun olduğunu binanın imar durumu ve beklentileriniz belirler; kararı keşiften sonra birlikte veriyoruz.",
  },
  {
    q: "Keşif ve ön görüşme ücretli mi?",
    a: "Hayır. Binanızı yerinde inceleyip ön değerlendirmeyi ücret talep etmeden yapıyoruz.",
  },
];

export default async function BakirkoyMuteahhitPage() {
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
      foundingDate: "1984",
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
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Bakırköy Müteahhit Hizmetleri" }]} />

          <header className="mt-6">
            <SectionEyebrow>Bakırköy</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              {TITLE}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binasını yeniletmek isteyen bir malik için en zor karar, işi kime emanet edeceğidir. Bakırköy müteahhit
              hizmetlerinde güvenin ve kalitenin adresi olmayı iddiayla değil, ilçede teslim ettiğimiz binalarla ve
              imzadan önce yazıya döktüğümüz şartnameyle anlatmayı tercih ediyoruz. Hacıosmanoğlu Yapı olarak
              2010&apos;dan bu yana işlerimizi Bakırköy&apos;de yoğunlaştırdık.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy&apos;de müteahhit seçerken güveni neye dayandırıyoruz?
              </h2>
              <p>
                Firmamız 1984&apos;te İrfan Cem Hacıosmanoğlu tarafından kuruldu; bugün ikinci nesilde Ömer Faruk
                Hacıosmanoğlu ile birlikte yönetiliyor. 1984–2010 arasında Bağcılar, Güneşli ve Güngören&apos;de,
                sonrasında Bakırköy&apos;de kentsel dönüşüm projeleri yürüttük. Ofisimiz de şantiyelerimize yakın,
                Kartaltepe&apos;de. Bu sayede malikler ekibe kolayca ulaşabiliyor, inşaatı yerinde takip edebiliyor.
              </p>
              <p>
                Güvenin ikinci ayağı yazılı taahhüttür. Teslim tarihini sözleşmeye yazıyor, inşaat boyunca şantiyeden
                fotoğraflarla düzenli bilgi veriyoruz. Firmamızı daha yakından tanımak isterseniz{" "}
                <Link href="/hakkimizda" className={linkClass}>
                  hakkımızda
                </Link>{" "}
                sayfasına göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Kaliteyi önceden görebileceğiniz bir şartname
              </h2>
              <p>
                Kalite, bina bittikten sonra değil, sözleşme imzalanırken konuşulmalıdır. Kat karşılığı
                sözleşmelerimizdeki teknik şartnamede taşıyıcı sistemden mutfağa kadar kullanılacak malzemeler yer alır.
                Betonda en az C35 sınıfını tercih ediyoruz; kesin sınıf her projede statik proje ve mühendislik
                gereksinimlerine göre belirlenir. Temel ve bodrum perdelerinde membran ile su yalıtımı, cephede sıva
                üzerine taşyünü ısı yalıtımı uyguluyoruz. Cephe tasarımı ise her binada kat maliklerinin temsil
                heyetinin onayına sunulur.
              </p>
              <p>
                Pencere, seramik, banyo, mutfak ve asansör gibi kalemlerin tamamını ve tercih ettiğimiz markaları{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfasında tek tek görebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Müteahhit görüşmelerine başlamadan önce resmi adımlarla firmanın rolünü ayırmak gerekir. Riskli yapı
                tespiti, Bakanlık tarafından lisanslandırılmış kuruluşlarca yapılır ve bu hizmete{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden de ulaşılabilir. Belediye tarafındaki işlemler için{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamıza, hukuki sorular için{" "}
                <Link href="/kentsel-donusum-avukati-bakirkoy" className={linkClass}>
                  kentsel dönüşüm avukatı
                </Link>{" "}
                yazımıza bakabilirsiniz. Başvurudan teslime tüm aşamaları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                bir arada anlatıyor. Yüz yüze görüşmek isterseniz{" "}
                <Link href="/bakirkoy-kentsel-donusum-ofisi" className={linkClass}>
                  Bakırköy ofisimize
                </Link>{" "}
                bekleriz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Bakırköy&apos;de teslim ettiğimiz binalar arasında{" "}
                <Link href="/projeler/bakirkoy-yeni-incirli-yolu-no-23-mine-apt" className={linkClass}>
                  Yeni İncirli Yolu No:23 Mine Apartmanı
                </Link>{" "}
                (2020),{" "}
                <Link href="/projeler/bakirkoy-incirli-cad-no-16-defne-apt" className={linkClass}>
                  İncirli Caddesi No:16 Defne Apartmanı
                </Link>{" "}
                (2023) ve{" "}
                <Link href="/projeler/bakirkoy-zumrutbahce-sk-no-11-mine-apt" className={linkClass}>
                  Zümrütbahçe Sokak No:11 Mine Apartmanı
                </Link>{" "}
                (2023) bulunuyor. Zuhuratbaba Caddesi dört yol köşesindeki binamızın inşaatı sürüyor; Kartaltepe ve
                Zuhuratbaba mahallelerindeki diğer parsellerde de ruhsat süreçleri devam ediyor. Son on yılda
                tamamladığımız ve sürdürdüğümüz işlerin ada-parsel listesini{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                İlk adım, binanıza gelip yaptığımız ücretsiz keşiftir. Ardından zemin etüdü, kat karşılığı veya nakit
                anlaşma, ruhsat ve yıkım, inşaat ve anahtar teslimi gelir. Toplam süre binanın büyüklüğüne, maliklerin
                anlaşmasına ve ruhsat işlemlerine bağlı olduğundan, net takvimi keşiften sonra çıkarıp sözleşmeye
                yazıyoruz. Binanızın durumundan emin değilseniz{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testiyle bir ön fikir edinebilirsiniz; bu test resmi tespitin yerine geçmez.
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
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Binanızı birlikte konuşalım</h2>
            <p className="mt-4 text-porcelain/75">
              Bakırköy&apos;deki binanız için müteahhit arıyorsanız bizi arayın veya WhatsApp&apos;tan yazın; ücretsiz
              keşif randevunuzu birlikte belirleyelim.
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
