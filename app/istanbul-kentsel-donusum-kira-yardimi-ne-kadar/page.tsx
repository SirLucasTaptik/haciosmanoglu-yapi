import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/istanbul-kentsel-donusum-kira-yardimi-ne-kadar";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "İstanbul Kentsel Dönüşüm Kira Yardımı Ne Kadar";
const DESCRIPTION =
  "İstanbul'da kentsel dönüşüm kira yardımının tutarı nasıl belirlenir, güncel miktar hangi resmi kaynaktan öğrenilir ve başvuru adımları nelerdir.";

export const metadata: Metadata = {
  title: { absolute: "İstanbul Kentsel Dönüşüm Kira Yardımı Ne Kadar | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "İstanbul Kentsel Dönüşüm Kira Yardımı Ne Kadar | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const OFFICIAL_LINKS = [
  {
    href: "https://istanbulakdm.csb.gov.tr/kira-yardimi-104466",
    label: "İstanbul Kentsel Dönüşüm Kira Yardımı Bilgilendirmesi",
  },
  {
    href: "https://www.turkiye.gov.tr/csb-kentsel-donusum-kira-yardimi-basvurusu-4621",
    label: "6306 Sayılı Kanun Kapsamında Kira Yardımı Başvurusu – e-Devlet",
  },
  { href: "https://www.kdb.gov.tr/", label: "Kentsel Dönüşüm Başkanlığı" },
  { href: "https://www.mevzuat.gov.tr/", label: "6306 Sayılı Kanun ve Uygulama Yönetmeliği" },
];

const FAQ = [
  {
    q: "Kira yardımının güncel tutarını nereden öğrenebilirim?",
    a: "Tutar ve süreler dönemsel olarak belirlenir. En güncel bilgiyi Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın İstanbul'daki kira yardımı bilgilendirme sayfasından ve e-Devlet'teki başvuru ekranından kontrol etmenizi öneririz.",
  },
  {
    q: "Kira yardımından kimler yararlanabilir?",
    a: "Riskli yapıdan tahliye edilen malikler ve kiracılar, mevzuattaki şartları sağlamaları hâlinde Bakanlık tarafından sağlanan kira yardımına başvurabilir. Başvurunun kabulü resmi değerlendirmeye bağlıdır.",
  },
  {
    q: "Devlet kira yardımı ile müteahhidin verdiği kira desteği aynı şey mi?",
    a: "Hayır. Devletin kira yardımı resmi bir başvuruyla alınır. Yüklenicinin inşaat süresince kira desteği verip vermeyeceği ise taraflar arasındaki anlaşmaya bağlıdır; veriliyorsa tutarı ve süresi sözleşmeye açıkça yazılmalıdır.",
  },
  {
    q: "Hacıosmanoğlu Yapı kira yardımı başvurusunda nasıl yardımcı oluyor?",
    a: "Kira yardımını biz ödemiyor ve başvuruyu sonuçlandırmıyoruz. Bizimle çalışan maliklerle güncel koşulları başvuru aşamasında birlikte kontrol ediyor, dönüşüm takvimini tahliye ve başvuru adımlarıyla uyumlu şekilde planlıyoruz.",
  },
];

export default async function IstanbulKentselDonusumKiraYardimiPage() {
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
              İstanbul Kentsel Dönüşüm Kira Yardımı Ne Kadar?
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              &quot;İstanbul kentsel dönüşüm kira yardımı ne kadar?&quot; sorusu, binası dönüşüme girecek hemen her
              malikin ve kiracının ilk sorularından biridir. Bu sayfada tutarın nasıl belirlendiğini, güncel miktarı
              hangi resmi kaynaktan öğrenebileceğinizi ve başvuru sürecinde nelere dikkat etmeniz gerektiğini sade bir
              dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; kira yardımını ödemez ve başvuruları
              sonuçlandırmaz. Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir yapı firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Kira yardımının tek ve sabit bir tutarı yoktur. Miktar ve yardımın süresi Bakanlık tarafından dönemsel
                olarak belirlenir ve zaman içinde güncellenebilir. Bu yüzden bir yazıda gördüğünüz rakam, başvuru
                yaptığınız gün geçerli olmayabilir. En doğru bilgi, Çevre, Şehircilik ve İklim Değişikliği
                Bakanlığı&apos;nın{" "}
                <a
                  href="https://istanbulakdm.csb.gov.tr/kira-yardimi-104466"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  İstanbul kira yardımı bilgilendirme sayfasında
                </a>{" "}
                ve e-Devlet başvuru ekranında yer alır. Biz de bu nedenle sitemizde bir rakam vermiyor, güncel koşulları
                başvuru aşamasında maliklerimizle birlikte kontrol ediyoruz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <p>
                Kira yardımı, 6306 sayılı Kanun kapsamında riskli yapı olarak tespit edilen ve tahliye edilen
                binalarla ilgilidir. Mevzuattaki şartları sağlayan malikler ve kiracılar başvurabilir. Başvurunun kabul
                edilip edilmeyeceği, kimin hangi süre için yararlanacağı resmi değerlendirmeyle belirlenir.
              </p>
              <p>
                Binanızın riskli olup olmadığından emin değilseniz, önce{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                sayfamızdaki kısa testle bir ön fikir edinebilirsiniz. Resmi sonuç ise yalnızca lisanslı kuruluşların
                yaptığı riskli yapı tespitiyle ortaya çıkar.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Binanın lisanslı bir kuruluş tarafından incelenmesi ve riskli yapı tespitinin yapılması</li>
                <li>Kat maliklerinin dönüşüm için karar alması ve yükleniciyle anlaşma yapılması</li>
                <li>Binanın tahliyesi ve yıkım öncesi hazırlıklar</li>
                <li>
                  Kira yardımı başvurusunun e-Devlet üzerinden ya da ilgili resmi kurum aracılığıyla yapılması
                </li>
                <li>Başvurunun resmi olarak değerlendirilmesi ve sonucun hak sahibine bildirilmesi</li>
              </ol>
              <p>
                Kat maliklerinin karar alırken hangi çoğunluğa ihtiyaç duyduğunu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda anlattık. Başvurudan teslime tüm aşamaları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Gerekli belgeler ve resmi kaynaklar
              </h2>
              <p>
                Başvuruda istenen belgelerin güncel listesi resmi sayfalarda yayımlanır. Hazırlık için binanın açık
                adresini, tapu bilgilerinizi ve riskli yapı tespitine ait bilgileri elinizin altında bulundurmanız işinizi
                kolaylaştırır. Güncel tutar, süre ve şartlar için aşağıdaki resmi kaynaklara başvurabilirsiniz:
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
              <p>
                Bakırköy&apos;deki binalar için yerel bilgi almak isterseniz{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda müdürlüğün iletişim bilgilerini derledik.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  İnternette görülen eski bir rakamı kesin tutar sanmak ve bütçeyi buna göre yapmak. Rakamı her zaman
                  resmi kaynaktan teyit edin.
                </li>
                <li>
                  Devletin kira yardımı ile yüklenicinin vereceği kira desteğini karıştırmak. İkisi farklıdır; yüklenici
                  kira desteği veriyorsa tutarı ve süresi sözleşmeye yazılmalıdır.
                </li>
                <li>
                  Sözleşmede teslim gecikmesi hâlinde ödenecek bedeli belirsiz bırakmak. Bu konuyu{" "}
                  <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                    kat karşılığı sözleşmesinde dikkat edilecek 10 madde
                  </Link>{" "}
                  yazımızda ele aldık. Devlet destekleri ve sözleşmelerle ilgili diğer yazılar{" "}
                  <Link href="/blog" className={linkClass}>
                    kentsel dönüşüm blogumuzda
                  </Link>{" "}
                  yer alıyor.
                </li>
                <li>Tahliye ve başvuru takvimini dönüşüm takvimiyle birlikte planlamamak.</li>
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
                aile firmasıyız. İstanbul kentsel dönüşüm sürecinde malikler en çok takvim, tahliye ve sözleşme
                konusunda netlik ister. Ücretsiz keşifte binanızı yerinde inceliyor, kat karşılığı ve nakit anlaşma
                seçeneklerini anlatıyor, kira yardımı başvurusuyla uyumlu bir takvim çıkarmanıza yardımcı oluyoruz.
                İstanbul genelindeki çalışmalarımız için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasına, teslim ettiğimiz binalar için{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasına göz atabilirsiniz.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Binanız için ücretsiz keşif
            </h2>
            <p className="mt-4 text-porcelain/75">
              Kira yardımı ve dönüşüm takviminizi birlikte planlamak için önce binanızı yerinde inceleyelim. Arayın veya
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
