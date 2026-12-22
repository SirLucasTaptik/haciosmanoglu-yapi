import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/riskli-yapi-tespiti-ve-karot";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Riskli Yapı Tespiti ve Karot";
const DESCRIPTION =
  "Riskli yapı tespiti ve karot: binadan beton numunesi neden alınır, tespiti kim yapar, süreç nasıl ilerler ve malikler nelere dikkat etmeli?";

export const metadata: Metadata = {
  title: { absolute: "Riskli Yapı Tespiti ve Karot | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Riskli Yapı Tespiti ve Karot | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const STEPS = [
  {
    title: "Ön değerlendirme",
    text: "Resmi başvurudan önce binanın yaşı, kat sayısı ve görünen hasarlar üzerinden ön fikir edinmek, maliklerin sürece hazırlıklı girmesini sağlar.",
  },
  {
    title: "Lisanslı kuruluşa başvuru",
    text: "Maliklerden biri ya da kanuni temsilcisi, Bakanlık tarafından lisanslandırılmış bir kuruluşa başvurur. Bütün maliklerin birlikte başvurması gerekmez.",
  },
  {
    title: "Yerinde inceleme ve karot alımı",
    text: "Kuruluşun ekibi binayı gezer, taşıyıcı elemanlardan karot denilen silindir biçimli beton numuneleri alır ve donatının durumunu kontrol eder.",
  },
  {
    title: "Laboratuvar ve rapor",
    text: "Karot numuneleri laboratuvarda test edilir; sonuçlar zemin ve yapı bilgileriyle birlikte değerlendirilerek bir rapor hazırlanır.",
  },
  {
    title: "Onay ve tapuya şerh",
    text: "Rapor yetkili idarenin kontrolünden geçer. Bina riskli yapı olarak belirlenirse bu durum tapuya işlenir ve maliklere bildirilir.",
  },
];

const MISTAKES = [
  "Karot alınacak gün binadaki herkesi önceden bilgilendirmemek; daire ve dükkânlara erişilemediğinde inceleme aksayabilir.",
  "Ön değerlendirme testini ya da göz kararı yapılan bir incelemeyi resmi tespit yerine koymak.",
  "Tebliğ edilen sonuca itiraz etmek isteyip süreyi kaçırmak.",
  "Tespit sonuçlanmadan bir yükleniciyle bağlayıcı sözleşme imzalamak.",
];

const FAQ = [
  {
    q: "Karot nedir, binadan neden numune alınır?",
    a: "Karot, binanın taşıyıcı elemanlarından özel bir aletle çıkarılan silindir biçimli beton numunesidir. Laboratuvarda test edilen bu numuneler, betonun bugünkü dayanımı hakkında bilgi verir ve riskli yapı tespiti raporunun temel verilerinden birini oluşturur.",
  },
  {
    q: "Riskli yapı tespitini kim yapar?",
    a: "Resmi tespiti yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından lisanslandırılmış kurum ve kuruluşlar yapabilir. Bu hizmete ve başvuru bilgilerine e-Devlet üzerinden ulaşabilirsiniz.",
  },
  {
    q: "\"Binam riskli mi?\" testi resmi tespitin yerine geçer mi?",
    a: "Hayır. Sitemizdeki test yalnızca ön fikir verir. Binanın riskli olup olmadığı, lisanslı kuruluşun karot ve diğer incelemelere dayanan raporuyla ortaya çıkar.",
  },
  {
    q: "Hacıosmanoğlu Yapı bu süreçte ne yapıyor?",
    a: "Ücretsiz keşifte binanızı yerinde değerlendiriyor ve riskli yapı tespiti sürecini sizin adınıza başlatabiliyoruz. Tespitin ardından anlaşma, ruhsat, yıkım ve inşaat aşamalarını da maliklerle birlikte yürütüyoruz.",
  },
];

export default async function RiskliYapiTespitiVeKarotPage() {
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
      "@type": "Service",
      name: TITLE,
      description: DESCRIPTION,
      serviceType: "Kentsel dönüşüm",
      provider: {
        "@type": "GeneralContractor",
        name: contact.companyName,
        url: siteUrl,
        telephone: contact.phoneHref,
        email: contact.email,
        address: contact.address,
      },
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
            <SectionEyebrow>Kentsel Dönüşüm</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Riskli Yapı Tespiti ve Karot
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşüm, binanın resmi olarak incelenmesiyle başlar. Riskli yapı tespiti ve karot alımı bu
              incelemenin en çok merak edilen iki parçasıdır: Binadan neden beton parçası çıkarıldığını, bu işi kimin
              yaptığını ve sonucun malikler için ne anlama geldiğini bu sayfada sade bir dille anlatıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Riskli yapı tespiti, 6306 sayılı Kanun kapsamında bir binanın deprem açısından riskli olup olmadığının
                resmi olarak belirlenmesidir. Bu işi yalnızca Bakanlık tarafından lisanslandırılmış kuruluşlar yapar.
                İnceleme sırasında taşıyıcı kolon ve perdelerden karot adı verilen silindir biçimli beton numuneleri
                alınır. Laboratuvarda test edilen bu numuneler, betonun bugünkü dayanımını gösterir ve raporun en önemli
                verilerinden biri olur.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <p>
                Binasının güvenliğinden emin olmak isteyen kat malikleri, kentsel dönüşüme karar vermeden önce resmi bir
                sonuca ihtiyaç duyan yöneticiler ve kira yardımı gibi haklardan yararlanmak isteyen malik ve kiracılar bu
                süreçle doğrudan ilgilidir. Kira yardımı ve vergi-harç muafiyetleri gibi destekler riskli yapılarla
                ilgili olduğu için tespit, dönüşümün resmi başlangıç noktasıdır. Kira yardımıyla ilgili ayrıntıları{" "}
                <Link href="/istanbul-kentsel-donusum-kira-yardimi-ne-kadar" className={linkClass}>
                  kira yardımı
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <ol className="space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="rounded-2xl bg-white p-5 shadow-sm">
                    <p className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{s.text}</p>
                  </li>
                ))}
              </ol>
              <p>
                Başvurudan itiraza kadar her aşamayı daha ayrıntılı okumak isterseniz{" "}
                <Link href="/blog/riskli-yapi-tespiti-nasil-yapilir" className={linkClass}>
                  riskli yapı tespiti nasıl yapılır
                </Link>{" "}
                yazımıza göz atabilirsiniz. Resmi başvurudan önce bir ön fikir edinmek için{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testimizi kullanabilirsiniz; test resmi tespitin yerini tutmaz, ama nereden başlayacağınızı gösterir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Gerekli belgeler ve resmi kaynaklar
              </h2>
              <p>
                Başvuruda tapu bilgileri ve bina bilgileri istenir; bu belgeleri önceden hazırlamak süreci hızlandırır.
                Lisanslı kuruluşlara ve başvuru bilgilerine e-Devlet üzerindeki{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Riskli Yapı Tespiti
                </a>{" "}
                hizmetinden ulaşabilirsiniz. Tebliğ edilen sonuca itiraz etmek isteyen malikler{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-ebasvuru-2773"
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Riskli Yapı Tespitine İtiraz
                </a>{" "}
                hizmetini kullanabilir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-5">
                {MISTAKES.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <p>
                Tespitin ardından malikler arsa payları oranında salt çoğunlukla uygulama kararı alabilir. Bu kuralın
                nasıl işlediğini{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda, sonraki adımları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda anlattık.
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
                Hacıosmanoğlu Yapı olarak 1984&apos;ten bu yana kentsel dönüşüm projeleri yürütüyoruz; 2010&apos;dan
                beri çalışmalarımızı Bakırköy&apos;de yoğunlaştırıyoruz. Ücretsiz keşifte binanızı yerinde
                değerlendiriyor, riskli yapı tespiti sürecini sizin adınıza başlatabiliyoruz. Tespitten sonra kat
                karşılığı ya da nakit anlaşma seçeneklerinden binanıza uygun olanı birlikte belirliyor; ruhsat, yıkım ve
                inşaat aşamalarını maliklerle düzenli bilgi paylaşarak yürütüyoruz. Tamamladığımız ve devam eden işleri{" "}
                <Link href="/projeler" className={linkClass}>
                  Projeler
                </Link>{" "}
                sayfasında görebilirsiniz.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">İletişim</h2>
            <p className="mt-4 text-porcelain/75">
              Binanızın riskli yapı tespiti için nereden başlayacağınızı birlikte konuşalım. Hemen arayın veya
              WhatsApp&apos;tan yazın; ücretsiz keşif randevunuzu birlikte belirleyelim.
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
