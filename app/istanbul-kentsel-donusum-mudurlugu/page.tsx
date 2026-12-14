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
  "İstanbul kentsel dönüşüm müdürlüğü arayanlar için hangi işin hangi kamu birimine ait olduğu, resmi bağlantılar ve görüşme öncesi hazırlık.";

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
  {
    href: "https://kentseldonusum.ibb.istanbul/",
    label: "İBB Kentsel Dönüşüm",
    text: "İstanbul Büyükşehir Belediyesi'nin kentsel dönüşüm bilgilendirme ve yönlendirme kaynağı.",
  },
  {
    href: "https://www.kdb.gov.tr/",
    label: "Kentsel Dönüşüm Başkanlığı",
    text: "Bakanlık düzeyindeki kentsel dönüşüm kurumunun resmi sitesi.",
  },
  {
    href: "https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609",
    label: "Riskli Yapı Tespiti – e-Devlet",
    text: "6306 sayılı Kanun kapsamındaki riskli yapı tespiti hizmetine e-Devlet üzerinden erişim.",
  },
  {
    href: "https://istanbulakdm.csb.gov.tr/kira-yardimi-104466",
    label: "İstanbul Kentsel Dönüşüm Kira Yardımı Bilgilendirmesi",
    text: "Kira yardımıyla ilgili İstanbul'a özel resmi bilgilendirme sayfası.",
  },
];

const FAQ = [
  {
    q: "İstanbul kentsel dönüşüm müdürlüğü tek bir kurum mu?",
    a: "Hayır. İstanbul'da kentsel dönüşümle ilgili işlemler farklı düzeylerdeki kamu birimlerinde yürür: ilçe belediyelerinin ilgili müdürlükleri, İstanbul Büyükşehir Belediyesi ve Bakanlık birimleri. Hangi birime gideceğiniz, binanızın bulunduğu ilçeye ve sorunuzun hangi aşamaya ait olduğuna göre değişir.",
  },
  {
    q: "Hacıosmanoğlu Yapı bir kamu kurumu mu?",
    a: "Hayır. Hacıosmanoğlu Yapı, Bakırköy Kartaltepe'de ofisi bulunan özel bir yapı firmasıdır. Resmi başvurular ve kararlar ilgili kurumlara aittir; biz bina sahiplerine ücretsiz keşif, proje ve inşaat aşamalarında destek oluyoruz.",
  },
  {
    q: "Riskli yapı tespiti için hangi kuruma başvurulur?",
    a: "6306 sayılı Kanun kapsamında riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır. Bu hizmete e-Devlet üzerinden de ulaşabilirsiniz.",
  },
  {
    q: "Binam Bakırköy'deyse hangi müdürlükle görüşmeliyim?",
    a: "Bakırköy'deki binalar için Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü'nün adres ve iletişim bilgilerini ayrı bir sayfada derledik. Ziyaret öncesinde güncel bilgileri belediyenin resmi sitesinden teyit etmenizi öneririz.",
  },
  {
    q: "Binam için ücretsiz keşif nasıl isterim?",
    a: "Bizi telefonla arayabilir, WhatsApp'tan ya da e-postayla yazabilirsiniz. Binanızı yerinde inceleyip ön değerlendirmemizi ve kat karşılığı ya da nakit anlaşma seçeneklerini sizinle paylaşırız.",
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
              İstanbul kentsel dönüşüm müdürlüğü diye arama yapan bina sahiplerinin çoğu aslında tek bir soruya yanıt
              arıyor: &ldquo;Binam için hangi resmi kuruma gitmeliyim?&rdquo; Bu sayfada İstanbul&apos;da dönüşüm
              işlemlerinin hangi kamu birimlerinde yürüdüğünü, resmi bağlantıları ve görüşmeye gitmeden önce
              hazırlamanız gerekenleri bir arada bulabilirsiniz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değil, İstanbul&apos;da kentsel dönüşüm projeleri yürüten özel bir
              yapı firmasıdır.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul için kentsel dönüşüm müdürlüğü: hangi iş hangi birimde?
              </h2>
              <p>
                İstanbul&apos;da &ldquo;kentsel dönüşüm müdürlüğü&rdquo; adıyla anılan tek bir merkez yoktur. Dönüşümle
                ilgili işler üç düzeyde ele alınır: binanın bulunduğu ilçe belediyesinin ilgili müdürlüğü, İstanbul
                Büyükşehir Belediyesi ve Bakanlık birimleri. Örneğin İBB&apos;nin Kentsel Dönüşüm Masası süreç hakkında
                bilgi ve yönlendirme sağlarken, riskli yapı tespiti Bakanlıkça lisanslandırılmış kuruluşlar tarafından
                yapılır.
              </p>
              <p>
                Aşağıdaki resmi kaynaklar, doğru birimi bulmanız için iyi bir başlangıç noktasıdır:
              </p>
              <ul className="space-y-3 rounded-3xl bg-white p-6 text-sm shadow-sm md:p-8">
                {OFFICIAL_LINKS.map((l) => (
                  <li key={l.href} className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {l.label}
                      </a>
                      <span className="block">{l.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Görüşmeye gitmeden önce sorunuzun hangi aşamaya ait olduğunu netleştirin: riskli yapı tespiti mi, kira
                yardımı mı, yoksa malikler arasındaki karar süreci mi? Yanınıza binanın açık adresini, ada ve parsel
                bilgisini, tapu kayıtlarını ve varsa önceki teknik raporları almanız, sizi doğru masaya yönlendirmeyi
                kolaylaştırır.
              </p>
              <p>
                Malikler arasında henüz uzlaşma sağlanamadıysa{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  kentsel dönüşümde salt çoğunluk kuralı
                </Link>{" "}
                yazımıza göz atabilirsiniz. Binanız Bakırköy&apos;deyse ilçe müdürlüğünün adres ve telefon bilgilerini{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda, başvurudan teslime tüm adımları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Hacıosmanoğlu Yapı 1984&apos;te kuruldu. 1984–2010 arasında Bağcılar, Güneşli ve Güngören&apos;de dönüşüm
                projeleri yürüttük; 2010&apos;dan beri Bakırköy&apos;de çalışıyoruz. Bakırköy Zuhuratbaba&apos;daki Mine
                Apartmanı 2020&apos;de hak sahiplerine teslim edildi,{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki projemiz
                </Link>{" "}
                ise devam ediyor. Tamamlanan ve süren binalarımızın tamamı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında yer alıyor.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi başvurular kamu kurumlarında ilerlerken inşaat tarafındaki iş bizimle yapılan ücretsiz keşifle
                başlar. Binayı yerinde görür, ön değerlendirmemizi paylaşırız; zemin etüdü ve teknik analizin ardından
                kat karşılığı ya da nakit anlaşma modelini birlikte seçeriz. İzinler, yıkım ve inşaat aşamalarından sonra
                daireler anahtar teslim edilir. Süre; binanın büyüklüğüne ve ruhsat sürecine bağlı olduğundan takvimi
                keşiften sonra, sözleşmeyle birlikte netleştiririz. Hizmetimizin genel özeti için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasını inceleyebilirsiniz.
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
              İstanbul&apos;daki binanız için bize ulaşın
            </h2>
            <p className="mt-4 text-porcelain/75">
              Resmi kurumlardan bilgi aldıktan sonra binanız için atılacak adımı birlikte planlayalım. Hemen arayın,
              WhatsApp&apos;tan ya da e-postayla yazın; ücretsiz keşif için randevu oluşturalım.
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
            Bu sayfa genel bilgilendirme amaçlıdır. Kurumların görev alanları ve iletişim bilgileri değişebileceğinden
            güncel bilgi için ilgili resmi kurumların web sitelerini kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
