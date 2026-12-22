import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/mimari-tasarim-ve-planlama";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşümde Mimari Tasarım ve Planlama";
const DESCRIPTION =
  "Kentsel dönüşümde mimari tasarım ve planlama nasıl ilerler? İmar durumu, daire dağılımı, cephe onayı ve ruhsat öncesi adımları sade bir dille anlatıyoruz.";

export const metadata: Metadata = {
  title: { absolute: "Mimari Tasarım ve Planlama | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    title: "Mimari Tasarım ve Planlama | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const STEPS = [
  {
    title: "Yerinde inceleme",
    text: "Ücretsiz keşifte mevcut binayı yerinde görür, maliklerin beklentilerini dinler ve ilk değerlendirmeyi sizinle paylaşırız.",
  },
  {
    title: "İmar durumunun öğrenilmesi",
    text: "Parsele ait imar durumu ve plan notları belediyeden alınır. Yeni binanın kat sayısı, yüksekliği ve toplam inşaat alanı bu belgeye göre şekillenir.",
  },
  {
    title: "Zemin etüdü ve teknik analiz",
    text: "Tasarımın sağlam bir temele oturması için zemin incelenir; taşıyıcı sistem ve mühendislik projeleri bu verilere göre hazırlanır.",
  },
  {
    title: "Daire dağılımının planlanması",
    text: "Mevcut bağımsız bölümler ve arsa payları göz önünde tutularak yeni binadaki daire büyüklükleri ve dağılımı kurgulanır.",
  },
  {
    title: "Mimari ve mühendislik projeleri",
    text: "Mimari proje; statik, mekanik ve elektrik projeleriyle birlikte, otopark, yangın güvenliği ve güncel yapı mevzuatı dikkate alınarak hazırlanır.",
  },
  {
    title: "Cephe onayı ve ruhsat",
    text: "Cephe tasarımı kat maliklerinin temsil heyetinin onayına sunulur. Projeler onaylanıp yapı ruhsatı alındıktan sonra yıkım ve inşaat aşamasına geçilir.",
  },
];

const MISTAKES = [
  "İmar durumu netleşmeden daire sayısı ve anlaşma koşulları üzerinde kesin söz vermek.",
  "Komşu parseldeki binanın kat sayısını kendi binası için örnek almak; aynı sokakta bile imar koşulları farklı olabilir.",
  "Otopark ve yangın güvenliği gibi zorunlulukları tasarımın sonuna bırakmak.",
  "Teknik şartnameyi ve cephe malzemelerini sözleşme öncesinde ayrıntılı incelememek.",
];

const FAQ = [
  {
    q: "Kentsel dönüşümde mimari tasarım ve planlama ne zaman başlar?",
    a: "Planlama, binanın yerinde incelenmesi ve parselin imar durumunun öğrenilmesiyle başlar. Mimari proje, zemin etüdü ve maliklerin anlaşmasıyla netleşen bilgiler üzerine hazırlanır.",
  },
  {
    q: "Yeni binanın kaç katlı olacağını kim belirler?",
    a: "Kat sayısı ve yapılabilecek inşaat alanı, parselin bağlı olduğu imar planı ve plan notlarıyla belirlenir. Bu bilgiler belediyeden alınan imar durumunda yer alır; müteahhit ya da malikler kendi başına seçemez.",
  },
  {
    q: "Binanın cephesi nasıl belirleniyor?",
    a: "Projelerimizde cephe tasarımı kat maliklerinin temsil heyetinin onayına sunulur. Cephe kaplaması ve bina girişi, onaylanan tasarıma uygun olarak uygulanır.",
  },
  {
    q: "Mimari proje onaylanmadan inşaata başlanabilir mi?",
    a: "Hayır. İnşaat ancak projeler onaylanıp yapı ruhsatı alındıktan sonra başlayabilir. Bu nedenle tasarım ve ruhsat aşaması dönüşüm takviminin önemli bir parçasıdır.",
  },
];

export default async function MimariTasarimVePlanlamaPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "tr-TR",
      mainEntityOfPage: `${siteUrl}${PATH}`,
      author: { "@type": "Organization", name: contact.companyName, url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: contact.companyName,
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.jpeg` },
      },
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
        { "@type": "ListItem", position: 2, name: "Mimari Tasarım ve Planlama", item: `${siteUrl}${PATH}` },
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
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Mimari Tasarım ve Planlama" }]} />

          <header className="mt-6">
            <SectionEyebrow>Rehber</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              {TITLE}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Mimari tasarım ve planlama, eski bir binanın yerine yapılacak yeni yapının nasıl görüneceğini, kaç
              daireden oluşacağını ve hangi kurallara uyacağını belirleyen aşamadır. Kentsel dönüşümde bu aşama yalnızca
              estetik bir tercih değildir; parselin imar koşulları, zemin verileri, maliklerin hakları ve yapı mevzuatı
              birlikte değerlendirilir. Bu rehberde süreci adım adım, sade bir dille anlatıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Kentsel dönüşümde tasarım, belediyeden alınan imar durumuyla başlar. Yapılabilecek kat sayısı ve inşaat
                alanı belli olduktan sonra zemin etüdü yapılır, yeni binadaki daire dağılımı kurgulanır ve mimari proje
                statik, mekanik ve elektrik projeleriyle birlikte hazırlanır. Projeler onaylanıp yapı ruhsatı alınmadan
                inşaata başlanamaz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <p>
                Bu konu; binası dönüşüme girecek kat malikleri, yönetim ve temsil heyeti üyeleri ile yeni binada daire
                sahibi olacak herkes için önemlidir. Yeni dairenin büyüklüğü, konumu, binanın cephesi ve ortak alanları
                bu aşamada şekillendiği için malikler sürecin başından itibaren bilgi sahibi olmalıdır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <ol className="space-y-6">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4">
                    <span className="font-display text-3xl font-bold text-gold">{i + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                      <p className="mt-2">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p>
                Kat sayısının nasıl belirlendiğini{" "}
                <Link href="/bakirkoy-kentsel-donusum-kat-izni" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Kat İzni
                </Link>{" "}
                sayfamızda, dönüşümün tüm aşamalarını ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda ayrıntılı olarak anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Gerekli belgeler ve resmi kaynaklar
              </h2>
              <p>
                Planlamanın temel belgesi, parsele ait imar durumudur. Bakırköy&apos;deki binalar için imar ve kentsel
                dönüşüm işlemlerinde muhatap Bakırköy Belediyesi&apos;dir. Tapu ve arsa payı bilgileri, daire dağılımının
                adil biçimde planlanması için gereklidir; zemin etüdü raporu ise mühendislik projelerinin dayanağıdır.
              </p>
              <p>
                Resmi bilgi için yalnızca ilgili kurumların sayfalarını esas alın:{" "}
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
                ve 6306 sayılı Kanun ile yapı mevzuatı için{" "}
                <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  mevzuat.gov.tr
                </a>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-6">
                {MISTAKES.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <p>
                Binalarımızda kullandığımız malzemeleri ve teknik şartname maddelerini{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfasında açıkça paylaşıyoruz.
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

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Profesyonel destek almak</h2>
              <p>
                Hacıosmanoğlu Yapı, 1984&apos;ten bu yana inşaat yapan bir aile firmasıdır ve 2010&apos;dan bu yana
                çalışmalarını Bakırköy&apos;de yoğunlaştırmaktadır. Dönüşüm projelerimizde planlamayı ücretsiz keşifle
                başlatır; kat karşılığı veya nakit anlaşma seçeneklerinden binanıza uygun olanı imar durumu netleştikten
                sonra birlikte belirleriz. Tamamladığımız ve devam eden binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamızda inceleyebilirsiniz.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Binanızın planlamasına birlikte başlayalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              Binanız için mimari tasarım ve planlama sürecini konuşmak isterseniz önce binanızı yerinde inceleyelim.
              Hemen arayın veya WhatsApp&apos;tan yazın; ücretsiz keşif randevunuzu birlikte belirleyelim.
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
