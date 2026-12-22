import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/deprem-yonetmeligine-uygun-insaat-neden-onemlidir";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir?";
const DESCRIPTION =
  "Deprem yönetmeliğine uygun inşaat neden önemlidir? Zemin, statik proje, beton sınıfı, denetim ve sık yapılan hatalar.";

export const metadata: Metadata = {
  title: { absolute: "Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir? | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    title: "Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir? | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const OFFICIAL_LINKS = [
  { href: "https://www.resmigazete.gov.tr/", label: "Resmî Gazete (Türkiye Bina Deprem Yönetmeliği, 18 Mart 2018, Sayı 30364)" },
  { href: "https://www.mevzuat.gov.tr/", label: "Mevzuat Bilgi Sistemi (yönetmeliğin güncel metni)" },
  { href: "https://tdth.afad.gov.tr/", label: "AFAD Türkiye Deprem Tehlike Haritası" },
  { href: "https://www.csb.gov.tr/", label: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı" },
];

const FAQ = [
  {
    q: "Eski binam yeni deprem yönetmeliğine uygun mu?",
    a: "Bunu binaya bakarak söylemek mümkün değildir. Güncel kurallardan önce ve çoğu zaman yapı denetimi olmadan inşa edilen binalarda risk daha yüksek olabilir. Kesin sonucu, Bakanlıkça lisanslandırılmış kuruluşların yaptığı riskli yapı tespiti verir.",
  },
  {
    q: "Deprem yönetmeliği hangi beton sınıfını şart koşuyor?",
    a: "Türkiye Bina Deprem Yönetmeliği, deprem etkisini karşılayan betonarme elemanlarda en az C25 sınıfı beton kullanılmasını şart koşar. Biz projelerimizde yaklaşım olarak en az C35 sınıfı beton tercih ediyoruz; kesin sınıf her projede statik proje ve mühendislik gereksinimlerine göre belirlenir.",
  },
  {
    q: "Yönetmeliğe uygunluğu kim kontrol eder?",
    a: "Projeler ruhsat aşamasında ilgili belediye tarafından incelenir. İnşaat süresince yapı denetim kuruluşları denetim yapar. Yüklenici de projeye ve şartnameye uygun uygulama yapmakla yükümlüdür.",
  },
  {
    q: "Binamın durumunu öğrenmek için ilk adım ne olmalı?",
    a: "Ön fikir için sitemizdeki 'Binam riskli mi?' testini kullanabilir, ardından ücretsiz keşif için bize ulaşabilirsiniz. Ekibimiz binanızı yerinde inceler ve ön değerlendirmeyi ücretsiz yapar.",
  },
];

export default async function DepremYonetmeligineUygunInsaatPage() {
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
        url: siteUrl,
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
              Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir?
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Deprem yönetmeliğine uygun inşaat, bir binanın olası bir depremde can güvenliğini koruyacak şekilde
              tasarlanıp yapılması demektir. İstanbul gibi deprem riski yüksek bir şehirde bu, yeni bir dairenin en
              önemli özelliğidir; çünkü sonradan görülemeyen ve değiştirilemeyen katmanlarla ilgilidir. Bu sayfada
              konunun neden önemli olduğunu, süreçte nelere bakmanız gerektiğini ve sık yapılan hataları anlatıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Türkiye&apos;de yeni binaların tasarımı ve yapımı, 18 Mart 2018 tarihli Resmî Gazete&apos;de
                (Sayı 30364) yayımlanan Türkiye Bina Deprem Yönetmeliği&apos;ne göre yapılır. Yönetmelik; binanın
                bulunduğu yerin deprem tehlikesini, zemin özelliklerini, taşıyıcı sistemin nasıl tasarlanacağını ve
                kullanılacak malzemelerin asgari niteliklerini tanımlar. Bu kurallara uyulduğunda bina, deprem
                yüklerini hesaplanmış bir şekilde taşıyacak biçimde inşa edilir. Uyulmadığında ise dışarıdan sağlam
                görünen bir binanın taşıyıcı sistemi yeterli olmayabilir. Kısacası mesele estetik ya da konfor değil,
                doğrudan içinde yaşayanların güvenliğidir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <p>
                Konu en çok, binası kentsel dönüşüme girecek kat maliklerini ve yeni bir konut almayı düşünenleri
                ilgilendirir. Güncel deprem yönetmeliklerinden önce ve çoğu zaman yapı denetimi olmadan inşa edilmiş
                binalarda oturuyorsanız, binanızın bugünkü kurallara göre nasıl bir durumda olduğunu öğrenmek ilk
                adımdır. Bunun için{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                sayfamızdaki kısa testle ön fikir edinebilirsiniz. Resmi sonuç ise yalnızca lisanslı kuruluşların
                yaptığı riskli yapı tespitiyle ortaya çıkar.
              </p>
              <p>
                Kat karşılığı anlaşma yapacak malikler için de konu önemlidir: Yeni binanın hangi standartlarla
                yapılacağı, sözleşmeye ve teknik şartnameye açıkça yazılmalıdır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <p>Depreme dayanıklı bir bina, tek bir aşamada değil, birbirini tamamlayan adımlarla ortaya çıkar:</p>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  <strong className="text-ink">Zemin etüdü:</strong> Binanın oturacağı zeminin özellikleri incelenir.
                  Dolgu veya yumuşak zeminler deprem etkisini artırabileceği için tasarım bu bilgiye göre yapılır.
                </li>
                <li>
                  <strong className="text-ink">Statik proje:</strong> Kolon, kiriş, perde ve temel gibi taşıyıcı
                  elemanlar, yönetmelikteki kurallara göre mühendislerce hesaplanır.
                </li>
                <li>
                  <strong className="text-ink">Ruhsat:</strong> Projeler ilgili belediye tarafından incelenir ve yapı
                  ruhsatı alınır.
                </li>
                <li>
                  <strong className="text-ink">Doğru malzeme:</strong> Beton sınıfı ve donatı, projede belirlenen
                  değerlere uygun seçilir. Yönetmelik, deprem etkisini karşılayan betonarme elemanlarda en az C25
                  sınıfı beton şartı koyar; biz yaklaşım olarak en az C35 sınıfı beton tercih ediyoruz.
                </li>
                <li>
                  <strong className="text-ink">Uygulama ve denetim:</strong> İnşaat projeye uygun şekilde yapılır ve
                  süreç boyunca yapı denetim kuruluşu tarafından denetlenir.
                </li>
                <li>
                  <strong className="text-ink">Koruma:</strong> Temel ve bodrum perdelerinde membran ile yapılan su
                  yalıtımı, taşıyıcı sistemi suya ve rutubete karşı korur; nem, zamanla betondaki demirlerin
                  paslanmasına yol açabilir.
                </li>
              </ol>
              <p>
                Projelerimizde kullandığımız beton sınıfını, yalıtım detaylarını ve malzemeleri{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfasında ayrıntılı olarak paylaştık. Dönüşümün tüm aşamaları için{" "}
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
                Yeni bir binanın deprem yönetmeliğine uygun inşaat sürecinden geçtiğini gösteren başlıca belgeler; zemin
                etüdü raporu, onaylı statik proje, yapı ruhsatı ve inşaat sonunda alınan yapı kullanma izni
                (iskân) belgesidir. Kat malikiyseniz bu belgeleri yükleniciden istemeye hakkınız vardır. Yönetmeliğin
                kendisine ve bölgenizin deprem tehlikesine ilişkin bilgilere aşağıdaki resmi kaynaklardan
                ulaşabilirsiniz:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                {OFFICIAL_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Binayı yalnızca cephesine, iç mekân malzemelerine ya da metrekaresine bakarak değerlendirmek. Asıl
                  güvenlik, görünmeyen taşıyıcı sistemde ve zeminde belirlenir.
                </li>
                <li>
                  Sözleşmede beton sınıfı ve malzemeler için &quot;birinci sınıf&quot; gibi genel ifadelerle yetinmek.
                  Teknik özellikler açıkça yazılmalıdır; bu konuyu{" "}
                  <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                    kat karşılığı sözleşmesinde dikkat edilecek 10 madde
                  </Link>{" "}
                  yazımızda ele aldık.
                </li>
                <li>
                  Mevcut binada kolon kesmek veya taşıyıcı duvar kaldırmak. Bu tür müdahaleler binanın deprem
                  dayanımını ciddi şekilde azaltır.
                </li>
                <li>Zemin etüdünü bir formalite gibi görmek ve projeyi zemin bilgisinden bağımsız düşünmek.</li>
                <li>Betonda paslanmış demir veya dökülme gibi işaretleri önemsememek ve uzman görüşü almamak.</li>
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
                1984&apos;ten bu yana inşaat yapan, 2010&apos;dan bu yana işlerini Bakırköy&apos;de yoğunlaştıran bir
                aile firmasıyız. Kentsel dönüşüm projelerimizde süreci ücretsiz keşif ve zemin etüdüyle başlatıyor,
                inşaat boyunca ilerlemeyi maliklerle düzenli olarak paylaşıyoruz. Teslim ettiğimiz ve devam eden
                binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında görebilir, sorularınız için{" "}
                <Link href="/iletisim" className={linkClass}>
                  iletişim
                </Link>{" "}
                sayfamızdan bize ulaşabilirsiniz.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Binanız için ücretsiz keşif
            </h2>
            <p className="mt-4 text-porcelain/75">
              Binanızın durumunu ve dönüşüm seçeneklerini konuşmak için önce yerinde inceleyelim. Hemen arayın veya
              WhatsApp&apos;tan yazın; keşif randevunuzu birlikte belirleyelim.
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
