import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";
import { COMPLETED_WORKS, ONGOING_WORKS } from "@/lib/data/trackRecord";

const PATH = "/bakirkoy-muteahhit-hizmetlerinde-guvenin-ve-kalitenin-adresi";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy Müteahhit Hizmetlerinde Güvenin ve Kalitenin Adresi";
const DESCRIPTION =
  "Bakırköy'de müteahhit arayan maliklere: iskanı alınmış binalarımız, teknik şartnamemiz, sözleşmeye yazılan teslim tarihi ve ücretsiz keşif.";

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

const bakirkoyCompleted = COMPLETED_WORKS.filter((w) => w.district === "Bakırköy");
const bakirkoyOngoing = ONGOING_WORKS.filter((w) => w.district === "Bakırköy");

const FAQ = [
  {
    q: "Bakırköy'de bitirdiğiniz binaları görebilir miyim?",
    a: "Evet. Bakırköy'de iskanını alarak teslim ettiğimiz binaların mahalle ve ada/parsel bilgileri projeler sayfamızda yer alıyor. Dilerseniz bu binaları yerinde de gezebilirsiniz.",
  },
  {
    q: "Kullanılacak malzemeler sözleşmede yazıyor mu?",
    a: "Evet. Beton sınıfından yalıtıma, doğramadan iç mekân malzemelerine kadar kullanılacak kalemler kat karşılığı sözleşmelerimizdeki teknik şartnamede tanımlanır. Ayrıntıları Yapı Kalitemiz sayfasında bulabilirsiniz.",
  },
  {
    q: "Teslim tarihi nasıl belirleniyor?",
    a: "Binanın büyüklüğü, maliklerin anlaşması ve ruhsat işlemleri süreyi belirler. Net takvimi ücretsiz keşiften sonra çıkarıyor ve teslim tarihini sözleşmeye yazıyoruz.",
  },
  {
    q: "İlk görüşme ve keşif ücretli mi?",
    a: "Hayır. Binanızı yerinde inceleyip ön değerlendirmeyi ücretsiz yapıyoruz.",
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
              Bakırköy Müteahhit Hizmetlerinde Güvenin ve Kalitenin Adresi
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binasını yenilemek isteyen Bakırköylü malikler için güvenilir bir müteahhit, söz verdiğini yazıya döken ve
              bitirdiği işleri gösterebilen firmadır. Hacıosmanoğlu Yapı olarak 1984&apos;ten bu yana konut inşa ediyor,
              2010&apos;dan bu yana işlerimizi Bakırköy&apos;de yoğunlaştırıyoruz. Aşağıda güveni ve kaliteyi neye
              dayandırdığımızı somut olarak anlatıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Güven: Bakırköy&apos;de gösterebildiğimiz işler
              </h2>
              <p>
                Bir müteahhide güvenmenin en kolay yolu, aynı ilçede bitirdiği binalara bakmaktır. Son 10 yılda
                Bakırköy&apos;de {bakirkoyCompleted.length} binanın iskanını alarak hak sahiplerine teslim ettik; ruhsat
                aşamasında {bakirkoyOngoing.length} projemiz daha var. Bu binalar Zuhuratbaba ve Kartaltepe
                mahallelerinde. Mahalle ve ada/parsel bilgilerini, fotoğraflarıyla birlikte{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamızda inceleyebilirsiniz.
              </p>
              <p>
                Firmamız 1984&apos;te İrfan Cem Hacıosmanoğlu tarafından kuruldu; bugün ikinci nesilde Ömer Faruk
                Hacıosmanoğlu ile birlikte çalışıyoruz. Ofisimiz de projelerimize yakın, Kartaltepe&apos;de. Ofisimizde
                neler konuştuğumuzu{" "}
                <Link href="/bakirkoy-kentsel-donusum-ofisi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Ofisi
                </Link>{" "}
                sayfasında anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Kalite: sözleşmeye yazılan teknik şartname
              </h2>
              <p>
                Kaliteyi vaatle değil, şartnameyle tanımlıyoruz. Kat karşılığı sözleşmelerimizdeki teknik şartnamede
                kullanılacak malzemeler marka ya da standart düzeyinde yazılır. Örneğin en az C35 sınıfı beton tercih
                ediyoruz (kesin sınıfı statik proje belirler), temel ve bodrum perdelerinde membran ile su yalıtımı,
                cephede taşyünü ısı yalıtımı uyguluyoruz. Cephe tasarımı ise binanın temsil heyetinin onayına sunulur.
              </p>
              <p>
                Pencereden seramiğe, mutfaktan banyoya kadar tüm kalemleri{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfasında görebilirsiniz. Birden fazla müteahhitten teklif aldıysanız, karşılaştırırken nelere
                bakmanız gerektiğini{" "}
                <Link href="/muteahhit-secimi-ve-teklif-karsilastirma" className={linkClass}>
                  Müteahhit Seçimi ve Teklif Karşılaştırma
                </Link>{" "}
                sayfamızda topladık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Çalışmamız ücretsiz keşifle başlar; ardından zemin etüdü, kat karşılığı veya nakit anlaşma, ruhsat ve
                yıkım, inşaat ve anahtar teslimi gelir. İnşaat boyunca ilerlemeyi fotoğraflarla paylaşıyor, teslim
                tarihini sözleşmeye yazıyoruz. Resmi riskli yapı tespiti ve belediye işlemleri ilgili kurumlarda yürür;
                bu adımlar için{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                ve{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfalarımıza, hukuki sorular için{" "}
                <Link href="/kentsel-donusum-avukati-bakirkoy" className={linkClass}>
                  Kentsel Dönüşüm Avukatı Bakırköy
                </Link>{" "}
                sayfamıza bakabilirsiniz.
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
              Binanız için ücretsiz keşif planlayalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              Bakırköy&apos;deki binanızı yerinde görelim, anlaşma seçeneklerini ve takvimi birlikte konuşalım. Arayın,
              WhatsApp&apos;tan yazın ya da e-posta gönderin.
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
