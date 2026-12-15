import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/istanbul-kentsel-donusum-mudurlugu";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "İstanbul Kentsel Dönüşüm Müdürlüğü";
const DESCRIPTION =
  "İstanbul kentsel dönüşüm müdürlüğü arayanlar için: hangi soru için belediyeye, İBB'ye ya da Bakanlığa başvurulur, resmi bağlantılar ve sonraki adımlar.";

export const metadata: Metadata = {
  title: { absolute: "İstanbul Kentsel Dönüşüm Müdürlüğü | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "İstanbul Kentsel Dönüşüm Müdürlüğü | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "İstanbul'da tek bir kentsel dönüşüm müdürlüğü mü var?",
    a: "Hayır. İstanbul'da kentsel dönüşümle ilgili işlemler farklı kurumlar arasında paylaşılır: ilçe belediyeleri, İstanbul Büyükşehir Belediyesi ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'na bağlı birimler. Sorunuzun hangi kuruma ait olduğunu bilmek, doğru yere başvurmanızı sağlar.",
  },
  {
    q: "Riskli yapı tespiti için nereye başvurulur?",
    a: "6306 sayılı Kanun kapsamında riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır; ilgili hizmete e-Devlet üzerinden de ulaşılabilir.",
  },
  {
    q: "Bakırköy'deki binam için hangi müdürlükle görüşmeliyim?",
    a: "İlçe düzeyindeki sorular için Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü ile görüşebilirsiniz. Adres ve iletişim bilgilerini Bakırköy Kentsel Dönüşüm Müdürlüğü sayfamızda derledik.",
  },
  {
    q: "Hacıosmanoğlu Yapı bir kamu kurumu mu?",
    a: "Hayır. Hacıosmanoğlu Yapı, Bakırköy Kartaltepe'de ofisi bulunan özel bir yapı firmasıdır. Resmi başvurular ve kararlar kamu kurumlarına aittir; biz bina sahiplerine ücretsiz keşif, proje ve inşaat süreçlerinde destek veriyoruz.",
  },
];

export default async function IstanbulKentselDonusumMudurluguPage() {
  const contact = await getContactInfo();
  const jsonLd = [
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
            <SectionEyebrow>İstanbul</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              İstanbul Kentsel Dönüşüm Müdürlüğü
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              &quot;İstanbul kentsel dönüşüm müdürlüğü&quot; diye arama yapan bina sahiplerinin çoğu aslında tek bir
              adres arıyor; oysa şehirde dönüşüm işlemleri birden fazla kurum arasında paylaşılıyor. Bu sayfada hangi
              soru için hangi kuruma yönelmeniz gerektiğini, resmi bağlantıları ve resmi adımlardan sonra binanız için
              neler yapılabileceğini sade bir dille özetledik.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel
              bir yapı firmasıdır.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da kentsel dönüşüm işlemleri hangi kurumlarda yürür?
              </h2>
              <p>
                İstanbul&apos;daki riskli yapı dönüşümleri 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi
                Hakkında Kanun kapsamında yürütülür. Bu çerçevede görev alan başlıca kamu tarafları şunlardır:
              </p>
              <ul className="list-disc space-y-3 pl-6">
                <li>
                  <span className="font-semibold text-ink">İlçe belediyeleri:</span> Bina ve ilçe ölçeğindeki
                  sorularınız için ilk muhatap çoğu zaman binanın bulunduğu ilçenin belediyesidir. Örneğin Bakırköy için{" "}
                  <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                    Bakırköy Kentsel Dönüşüm Müdürlüğü
                  </Link>{" "}
                  sayfamızda iletişim bilgilerini bulabilirsiniz.
                </li>
                <li>
                  <span className="font-semibold text-ink">İstanbul Büyükşehir Belediyesi:</span> Şehir genelinde bilgi
                  ve yönlendirme için{" "}
                  <a
                    href="https://kentseldonusum.ibb.istanbul/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    İBB Kentsel Dönüşüm
                  </a>{" "}
                  kaynaklarına başvurabilirsiniz.
                </li>
                <li>
                  <span className="font-semibold text-ink">Bakanlık ve bağlı birimler:</span> Riskli yapı tespiti,
                  Bakanlık tarafından lisanslandırılmış kuruluşlarca yapılır ve hizmete{" "}
                  <a
                    href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    e-Devlet
                  </a>{" "}
                  üzerinden ulaşılabilir. Ulusal ölçekteki bilgiler için{" "}
                  <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Kentsel Dönüşüm Başkanlığı
                  </a>
                  , İstanbul&apos;a özel kira yardımı bilgisi için ise{" "}
                  <a
                    href="https://istanbulakdm.csb.gov.tr/kira-yardimi-104466"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Bakanlığın İstanbul kira yardımı bilgilendirmesi
                  </a>{" "}
                  incelenebilir.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Resmi bir birime gitmeden önce sorunuzu netleştirmek işinizi kolaylaştırır: Binanızın riskli olup
                olmadığını mı öğrenmek istiyorsunuz, malikler arası karar sürecini mi soruyorsunuz, yoksa kira yardımı
                gibi bir destek mi arıyorsunuz? Her biri farklı bir kurumun ya da farklı bir başvuru kanalının konusu
                olabilir. Yanınızda binanın açık adresi, ada ve parsel bilgisi ile tapu kayıtları bulunursa
                yönlendirme daha hızlı olur.
              </p>
              <p>
                Kat malikleri arasında karar aşamasındaysanız{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  kentsel dönüşümde salt çoğunluk kuralı
                </Link>{" "}
                yazımız, başvurudan teslime kadar tüm adımlar için de{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamız yol gösterebilir. Kurum bilgileri zaman içinde değişebileceği için başvuru öncesinde ilgili
                kurumun resmi sitesinden güncel bilgiyi kontrol etmenizi öneririz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Hacıosmanoğlu Yapı 1984&apos;te kuruldu. 1984 ile 2010 arasında Bağcılar, Güneşli ve Güngören&apos;de
                dönüşüm projeleri yürüttük; 2010&apos;dan bu yana Bakırköy&apos;e odaklanıyoruz. Zuhuratbaba
                Mahallesi&apos;ndeki Mine Apartmanı 2020&apos;de tamamlanarak hak sahiplerine teslim edildi.
                Tamamlanan ve devam eden binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında, İstanbul genelindeki hizmetimizin özetini ise{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasında bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi başvurular kamu kurumlarında ilerlerken inşaat tarafındaki süreç bizimle ücretsiz keşifle başlar.
                Binanızı yerinde inceleyip ön değerlendirmeyi paylaşırız; ardından zemin etüdü ve teknik analiz, kat
                karşılığı ya da nakit anlaşma, yasal izinler, yıkım ve inşaat aşamaları gelir ve süreç anahtar teslimle
                tamamlanır. Toplam süre binanın büyüklüğüne ve ruhsat sürecine bağlı olduğundan kesin takvimi keşif
                sonrasında ve sözleşmeyle birlikte netleştiriyoruz.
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
              Binanız için bir sonraki adımı birlikte atalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              Resmi kurumlardan bilgi aldıktan sonra binanızın dönüşümünü planlamak için bize ulaşın. Telefon, WhatsApp
              veya e-posta ile ücretsiz keşif randevusu oluşturabilirsiniz.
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

          <p className="mt-8 text-xs leading-relaxed text-inkMuted/80">
            Bu sayfadaki kurum bilgileri bilgilendirme amaçlıdır; güncel bilgi için ilgili kurumların resmi web
            sitelerini kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
