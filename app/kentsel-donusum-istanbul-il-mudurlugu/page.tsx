import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul-il-mudurlugu";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm İstanbul İl Müdürlüğü";
const DESCRIPTION =
  "Kentsel dönüşümde İstanbul İl Müdürlüğü ve Bakanlık birimlerinin resmi kaynakları, hangi işin hangi kuruma ait olduğu ve başvuru öncesi hazırlık.";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm İstanbul İl Müdürlüğü | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm İstanbul İl Müdürlüğü | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const OFFICIAL_LINKS = [
  {
    href: "https://istanbul.csb.gov.tr/",
    label: "Çevre, Şehircilik ve İklim Değişikliği İstanbul İl Müdürlüğü",
  },
  {
    href: "https://istanbulakdm.csb.gov.tr/kira-yardimi-104466",
    label: "Bakanlığın İstanbul kentsel dönüşüm kira yardımı bilgilendirmesi",
  },
  { href: "https://www.kdb.gov.tr/", label: "Kentsel Dönüşüm Başkanlığı" },
  { href: "https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609", label: "Riskli yapı tespiti – e-Devlet" },
  { href: "https://kentseldonusum.ibb.istanbul/", label: "İBB Kentsel Dönüşüm" },
  { href: "https://www.mevzuat.gov.tr/", label: "6306 Sayılı Kanun ve Uygulama Yönetmeliği" },
];

const FAQ = [
  {
    q: "Kentsel dönüşüm için İstanbul İl Müdürlüğü'ne nasıl ulaşırım?",
    a: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı İstanbul İl Müdürlüğü'nün güncel adres, telefon ve duyurularına istanbul.csb.gov.tr adresindeki resmi siteden ulaşabilirsiniz. İletişim bilgileri değişebileceği için ziyaret öncesinde resmi siteyi kontrol etmenizi öneririz.",
  },
  {
    q: "Hacıosmanoğlu Yapı İl Müdürlüğü'ne bağlı bir kurum mu?",
    a: "Hayır. Hacıosmanoğlu Yapı, Bakırköy Kartaltepe'de ofisi bulunan özel bir yapı firmasıdır. Resmi başvurular ve kararlar ilgili kamu kurumlarına aittir; biz bina sahiplerine ücretsiz keşif, proje ve inşaat süreçlerinde destek veriyoruz.",
  },
  {
    q: "Riskli yapı tespiti için İl Müdürlüğü'ne mi başvurmalıyım?",
    a: "Riskli yapı tespiti, 6306 sayılı Kanun kapsamında Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır ve bu hizmete e-Devlet üzerinden de ulaşılabilir. Tespitin ardından hangi işlemin hangi birimde yürüdüğünü resmi kaynaklardan teyit etmek en sağlıklı yoldur.",
  },
  {
    q: "Kira yardımı başvurusu nereden yapılır?",
    a: "6306 sayılı Kanun kapsamındaki kira yardımı Bakanlık tarafından sağlanır ve başvuru e-Devlet üzerinden yapılabilir. Güncel koşullar için Bakanlığın İstanbul kira yardımı bilgilendirme sayfasını incelemenizi öneririz.",
  },
  {
    q: "Resmi süreçten sonra binam için ne zaman keşif isteyebilirim?",
    a: "Dilediğiniz aşamada. Telefon, WhatsApp veya e-posta ile bize ulaştığınızda binanızı yerinde inceler, ön değerlendirmeyi ve kat karşılığı ya da nakit anlaşma seçeneklerini sizinle paylaşırız.",
  },
];

export default async function KentselDonusumIstanbulIlMudurluguPage() {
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
              Kentsel Dönüşüm İstanbul İl Müdürlüğü
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşüm İstanbul İl Müdürlüğü araması yapan bina sahipleri çoğunlukla aynı soruya yanıt arar:
              Resmi bilgiyi nereden alırım ve dosyam hangi kurumda yürür? Bu sayfada Çevre, Şehircilik ve İklim
              Değişikliği Bakanlığı&apos;nın İstanbul&apos;daki resmi kaynaklarını, işlemlerin hangi kuruma ait olduğunu
              ve başvurudan önce hazırlamanız gerekenleri bir araya getirdik.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir. Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel
              bir yapı firmasıyız; resmi işlemler için aşağıdaki kurum sayfalarını kullanmanızı öneririz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul için resmi kaynaklar
              </h2>
              <p>
                Bakanlığın İstanbul İl Müdürlüğü&apos;ne ait güncel adres, telefon ve duyurular resmi web sitesinde
                yayımlanır. Kentsel dönüşümle ilgili diğer resmi bilgi ve başvuru ekranları ise farklı kurumların
                sayfalarında yer alır. En sık ihtiyaç duyulan bağlantılar şunlardır:
              </p>
              <ul className="space-y-3 rounded-3xl bg-white p-6 text-sm shadow-sm md:p-8">
                {OFFICIAL_LINKS.map((l) => (
                  <li key={l.href} className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Dönüşüm sürecinde tek bir kapı yoktur. Riskli yapı tespiti, 6306 sayılı Kanun kapsamında Bakanlıkça
                lisanslandırılmış kuruluşlar tarafından yapılır; kira yardımı Bakanlık tarafından sağlanır ve e-Devlet
                üzerinden başvurulur; ruhsat gibi imar işlemleri ise ilçe belediyesinde yürür. Sorunuzun hangi aşamaya
                ait olduğunu bilerek başvurmanız, doğru birime daha hızlı ulaşmanızı sağlar. Bakırköy&apos;deki
                belediye birimi için{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamıza, kira yardımının nasıl belirlendiği için{" "}
                <Link href="/istanbul-kentsel-donusum-kira-yardimi-ne-kadar" className={linkClass}>
                  kira yardımı rehberimize
                </Link>{" "}
                bakabilirsiniz.
              </p>
              <p>
                Kuruma gitmeden ya da yazılı başvuru yapmadan önce binanın açık adresini, ada ve parsel numarasını,
                tapu bilgilerini ve varsa önceki teknik raporları hazır bulundurun. Maliklerin karar aşamasındaysanız{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımız, adım adım yol haritası için ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                yararlı olacaktır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984 yılında kurulan Hacıosmanoğlu Yapı, 2010&apos;dan beri çalışmalarını Bakırköy&apos;de
                sürdürüyor; ofisimiz Kartaltepe&apos;de. Zuhuratbaba Mahallesi&apos;ndeki Mine Apartmanı 2020 yılında
                tamamlanıp hak sahiplerine teslim edildi,{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki projemizde
                </Link>{" "}
                ise inşaat devam ediyor. Tüm çalışmalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi aşamalar ilgili kurumlarda ilerlerken, inşaat tarafındaki süreç bizimle ücretsiz bir keşifle
                başlar. Binanızı yerinde görür, ön değerlendirmemizi paylaşırız. Ardından zemin etüdü ve teknik analiz,
                kat karşılığı ya da nakit anlaşma, yasal izinler, yıkım ve inşaat aşamaları gelir; süreç anahtar
                teslimiyle biter. Toplam süre binanın büyüklüğüne ve ruhsat sürecine göre değiştiğinden net takvimi
                keşiften sonra sözleşmeyle birlikte belirliyoruz. İstanbul genelindeki hizmetimizin özetini{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasında bulabilirsiniz.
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
              Resmi kurumlardan bilgi aldıktan sonra binanızın dönüşümünü konuşmak için bizi arayın, WhatsApp&apos;tan
              yazın ya da e-posta gönderin; ücretsiz keşif randevunuzu oluşturalım.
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
            Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır. Kurumların adres, telefon ve başvuru koşulları
            değişebileceğinden güncel bilgi için ilgili resmi web sitelerini kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
