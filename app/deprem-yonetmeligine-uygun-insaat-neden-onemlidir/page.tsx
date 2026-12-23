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
  "Deprem yönetmeliğine uygun inşaat neden önemlidir, yeni binada neye bakılmalı? Zemin etüdü, statik proje ve beton sınıfı üzerine sade bir rehber.";

export const metadata: Metadata = {
  title: { absolute: "Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir? | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir? | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Binamın deprem yönetmeliğine uygun olup olmadığını nasıl öğrenirim?",
    a: "Kesin sonuç, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından lisanslandırılmış kuruluşların yaptığı riskli yapı tespitiyle alınır. Binadan beton (karot) numuneleri alınır ve rapor hazırlanır. Ön fikir için sitemizdeki “Binam riskli mi?” testini kullanabilirsiniz.",
  },
  {
    q: "Eski binalar neden daha fazla risk taşıyor?",
    a: "2000 öncesi binalar, güncel deprem yönetmeliklerinden önceki kurallarla ve çoğunlukla yapı denetimi olmadan yapıldı. Kolon kesilmesi, taşıyıcı duvarların kaldırılması ya da betondaki demirlerin paslanması da binanın deprem dayanımını azaltabilir.",
  },
  {
    q: "Yeni binalarınızda hangi beton sınıfını kullanıyorsunuz?",
    a: "Yaklaşım olarak en az C35 sınıfı beton tercih ediyoruz. Kesin beton sınıfı her projede statik proje ve mühendislik gereksinimlerine göre belirlenir. Türkiye Bina Deprem Yönetmeliği, deprem etkisini karşılayan betonarme elemanlarda en az C25 sınıfını şart koşar.",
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
              Deprem Yönetmeliğine Uygun İnşaat Neden Önemlidir?
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Deprem yönetmeliğine uygun inşaat neden önemlidir sorusunun cevabı basittir: Bir binanın depremde
              ayakta kalması, kâğıt üzerindeki projeden şantiyedeki betona kadar her aşamanın kurallara uygun
              yapılmasına bağlıdır. Bu sayfada yeni bir binada neye bakmanız gerektiğini ve kentsel dönüşümde bu
              süreci nasıl yürüttüğümüzü sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değil, Bakırköy&apos;de kentsel dönüşüm projeleri yapan özel bir
              yapı firmasıdır. Mevzuatla ilgili kesin bilgi için resmi kaynaklara başvurun.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Türkiye Bina Deprem Yönetmeliği, 18 Mart 2018 tarihli Resmî Gazete&apos;de (Sayı 30364) yayımlanan ve
                binaların deprem etkisine karşı nasıl tasarlanıp yapılacağını belirleyen kurallar bütünüdür. Bu
                kurallara uygun yapılan bir binada zemin incelenir, taşıyıcı sistem statik projeye göre hesaplanır ve
                yeterli dayanımda beton kullanılır. Kısacası yönetmeliğe uygunluk, binada yaşayanların can güvenliğinin
                temelidir.
              </p>
              <p>
                Eski binalarda risk daha yüksektir: 2000 öncesi binalar, güncel deprem yönetmeliklerinden önceki
                kurallarla ve çoğunlukla yapı denetimi olmadan yapıldı. Sonradan kolon kesmek ya da taşıyıcı duvar
                kaldırmak da binanın deprem dayanımını ciddi şekilde azaltır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Yeni binada nelere dikkat etmeli?
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong className="font-semibold text-ink">Zemin etüdü:</strong> Binanın oturacağı zemin incelenir
                  ve raporlanır. Dolgu veya yumuşak zeminler deprem etkisini artırabilir.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Statik proje:</strong> Kolon, kiriş ve perdeler bu
                  projeye göre boyutlandırılır; beton sınıfı da buna göre belirlenir.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Beton sınıfı:</strong> Yönetmelik, deprem etkisini
                  karşılayan betonarme elemanlarda en az C25 sınıfı beton şart koşar. Biz yaklaşım olarak en az C35
                  sınıfı beton tercih ediyoruz; kesin sınıf her projede statik proje ve mühendislik gereksinimlerine
                  göre belirlenir.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Su yalıtımı:</strong> Temel ve bodrum perdelerinde
                  membran ile su yalıtımı yapıyoruz. Sürekli nem, zamanla betondaki demirlerin paslanmasına yol açar.
                </li>
              </ul>
              <p>
                Kullandığımız malzemelerin tamamını{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfasında bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Ücretsiz keşif: binanızı yerinde inceler, ilk değerlendirmemizi paylaşırız.</li>
                <li>Zemin etüdü: teknik analiz ve raporlama.</li>
                <li>Anlaşma: kat karşılığı veya nakit anlaşma seçenekleri.</li>
                <li>Yıkım ve ruhsat: yasal izinler ve yıkım süreci.</li>
                <li>İnşaat: düzenli ilerleme paylaşımı ile yapım.</li>
                <li>Teslim: anahtar teslimi ve garanti belgeleri.</li>
              </ol>
              <p>
                Mevcut binanızın durumunu merak ediyorsanız önce{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testiyle ön fikir edinebilir,{" "}
                <Link href="/riskli-yapi-tespiti-ve-karot" className={linkClass}>
                  Riskli Yapı Tespiti ve Karot
                </Link>{" "}
                sayfamızda resmi tespitin nasıl yapıldığını okuyabilirsiniz. Dönüşümün bütün adımları için{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamıza göz atın.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Resmi kaynaklar</h2>
              <p>
                Yönetmeliğin ve 6306 sayılı Kanun&apos;un güncel metinleri için{" "}
                <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  mevzuat.gov.tr
                </a>
                , kentsel dönüşüm süreçleri için{" "}
                <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Kentsel Dönüşüm Başkanlığı
                </a>{" "}
                sayfalarına başvurabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Profesyonel destek almak</h2>
              <p>
                1984&apos;ten beri inşaat yapan bir aile firması olarak kentsel dönüşüm projelerimizi ağırlıklı olarak
                Bakırköy&apos;de yürütüyoruz. Tamamladığımız binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamızda görebilir, sorularınız için{" "}
                <Link href="/iletisim" className={linkClass}>
                  iletişim
                </Link>{" "}
                sayfamızdan bize ulaşabilirsiniz.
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
              Binanızı yerinde birlikte değerlendirelim
            </h2>
            <p className="mt-4 text-porcelain/75">
              Binanız bugünün deprem yönetmeliğini karşılıyor mu, dönüşüm sizin için doğru adım mı? Hemen arayın ya da
              WhatsApp&apos;tan yazın; ücretsiz keşif için gün belirleyelim.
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
