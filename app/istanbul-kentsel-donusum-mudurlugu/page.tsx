import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/istanbul-kentsel-donusum-mudurlugu";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "İstanbul Kentsel Dönüşüm Müdürlüğü";
const DESCRIPTION =
  "İstanbul kentsel dönüşüm müdürlüğü arayanlar için: ilçe belediyesi, İBB ve Bakanlık birimlerinin görevleri, resmi bağlantılar ve başvuru öncesi hazırlık.";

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

const OFFICIAL_LINKS = [
  { href: "https://kentseldonusum.ibb.istanbul/", label: "İBB Kentsel Dönüşüm" },
  { href: "https://www.kdb.gov.tr/", label: "Kentsel Dönüşüm Başkanlığı" },
  {
    href: "https://istanbulakdm.csb.gov.tr/kira-yardimi-104466",
    label: "İstanbul Kentsel Dönüşüm Kira Yardımı Bilgilendirmesi",
  },
  { href: "https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609", label: "Riskli Yapı Tespiti – e-Devlet" },
  {
    href: "https://www.bakirkoy.bel.tr/tr/mudurluk/kentsel-donusum-mudurlugu/iletisim",
    label: "Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü – İletişim",
  },
  { href: "https://www.mevzuat.gov.tr/", label: "6306 Sayılı Kanun ve Uygulama Yönetmeliği" },
];

const FAQ = [
  {
    q: "İstanbul'da tek bir kentsel dönüşüm müdürlüğü mü var?",
    a: "Hayır. Dönüşümle ilgili işlemler ilçe belediyelerinin ilgili müdürlükleri, İstanbul Büyükşehir Belediyesi ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı birimleri arasında paylaşılır. Hangi kuruma gideceğiniz, işleminizin türüne ve binanızın bulunduğu ilçeye göre değişir.",
  },
  {
    q: "Binam Bakırköy'de; hangi müdürlüğe başvurmalıyım?",
    a: "Bakırköy'deki binalar için ilk adres Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü'dür. Adres ve iletişim bilgilerini Bakırköy Kentsel Dönüşüm Müdürlüğü sayfamızda ve belediyenin resmi web sitesinde bulabilirsiniz.",
  },
  {
    q: "Riskli yapı tespiti için müdürlüğe gitmem gerekiyor mu?",
    a: "6306 sayılı Kanun kapsamında riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır; ilgili hizmete e-Devlet üzerinden de ulaşılabilir. Müdürlüklerden ise sürecin hangi aşamasında olduğunuzu ve sonraki adımı öğrenebilirsiniz.",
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
              &quot;İstanbul Kentsel Dönüşüm Müdürlüğü&quot; diye arama yapan bina sahiplerinin çoğu aslında tek bir
              sorunun cevabını arıyor: Binam için hangi kuruma gitmeliyim? İstanbul&apos;da dönüşüm işlemleri tek bir
              ofiste değil; ilçe belediyeleri, İstanbul Büyükşehir Belediyesi ve Bakanlık birimleri arasında paylaşılır.
              Bu sayfada hangi kurumun neyle ilgilendiğini, resmi bağlantıları ve başvuru öncesi hazırlığı özetledik.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değil, Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir
              yapı firmasıdır.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da kentsel dönüşüm müdürlüğü hangi kurum?
              </h2>
              <p>
                Aradığınız birim, yapmak istediğiniz işleme göre değişir. Genel çerçeve şöyledir:
              </p>
              <ul className="list-disc space-y-3 pl-6">
                <li>
                  <span className="font-semibold text-ink">İlçe belediyeleri:</span> Pek çok ilçe belediyesinin
                  bünyesinde kentsel dönüşümle ilgilenen bir müdürlük bulunur. Binanızın bulunduğu ilçedeki birim,
                  yerel işlemler ve yönlendirme için ilk başvuracağınız yerdir. Örneğin Bakırköy için{" "}
                  <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                    Bakırköy Kentsel Dönüşüm Müdürlüğü
                  </Link>{" "}
                  sayfamızda iletişim bilgilerini derledik.
                </li>
                <li>
                  <span className="font-semibold text-ink">İstanbul Büyükşehir Belediyesi:</span> İBB&apos;nin kentsel
                  dönüşüm birimi, süreç hakkında bilgi edinme, teknik ve hukuki konularda yönlendirme ve uzlaşma
                  süreçleri hakkında bilgilendirme sunar.
                </li>
                <li>
                  <span className="font-semibold text-ink">
                    Çevre, Şehircilik ve İklim Değişikliği Bakanlığı:
                  </span>{" "}
                  6306 sayılı Kanun kapsamındaki işlemler ve kira yardımı gibi destekler Bakanlık ile Kentsel Dönüşüm
                  Başkanlığı tarafından yürütülür; başvuruların bir kısmı e-Devlet üzerinden yapılır.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Kurumların adres, telefon ve çalışma saatleri değişebileceği için ziyaretten önce bilgileri mutlaka resmi
                sitelerden kontrol edin. Görüşmeye giderken binanın açık adresini, ada ve parsel bilgisini, tapu
                kayıtlarını ve varsa önceki teknik raporları yanınıza almanız, doğru birime daha hızlı yönlendirilmenizi
                sağlar.
              </p>
              <p>
                Malikler arasında henüz karar aşamasındaysanız, 2023 değişikliğiyle gelen{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                hakkındaki yazımız işinize yarayabilir. Başvurudan teslime kadar tüm adımları{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda topladık.
              </p>
              <p className="font-semibold text-ink">Resmi bağlantılar:</p>
              <ul className="space-y-2">
                {OFFICIAL_LINKS.map((l) => (
                  <li key={l.href} className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-1 shrink-0 text-gold" />
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;te kurulan firmamız, 2010&apos;a kadar Bağcılar, Güneşli ve Güngören&apos;de projeler yürüttü;
                2010&apos;dan bu yana ise Bakırköy&apos;deki kentsel dönüşüm projelerine odaklanıyor. Zuhuratbaba
                Mahallesi&apos;ndeki Mine Apartmanı 2020 yılında tamamlanarak hak sahiplerine teslim edildi; Zuhuratbaba
                Caddesi dört yol köşesindeki projemizin inşaatı ise devam ediyor. Tüm binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında görebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi işlemler ilgili kurumlarda ilerlerken, inşaat tarafında süreç bizimle ücretsiz keşifle başlar.
                Binayı yerinde inceler, ön değerlendirmeyi paylaşırız; ardından zemin etüdü ve teknik analiz, kat
                karşılığı veya nakit anlaşma, yasal izinler, yıkım ve inşaat aşamaları gelir ve süreç anahtar teslimiyle
                tamamlanır. Süre binanın büyüklüğüne ve ruhsat sürecine göre değiştiğinden net takvimi keşif sonrasında
                belirliyoruz. Hizmetimizin genel özeti için{" "}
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
              Binanız için bir sonraki adımı birlikte planlayalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              Kurumlardan bilgi aldıktan sonra binanızın dönüşümü için bizimle görüşün. Telefon, WhatsApp veya e-posta
              ile ulaşın; ücretsiz keşif için randevu oluşturalım.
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
