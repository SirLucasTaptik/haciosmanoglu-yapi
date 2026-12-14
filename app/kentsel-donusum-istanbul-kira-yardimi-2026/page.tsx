import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul-kira-yardimi-2026";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm İstanbul Kira Yardımı 2026";
const DESCRIPTION =
  "İstanbul'da kentsel dönüşüm kira yardımına kimler başvurabilir, başvuru nereden yapılır, 2026 tutarları nereden öğrenilir? Resmi bağlantılar ve süreç.";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm İstanbul Kira Yardımı 2026 | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm İstanbul Kira Yardımı 2026 | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const OFFICIAL_LINKS = [
  {
    href: "https://www.turkiye.gov.tr/csb-kentsel-donusum-kira-yardimi-basvurusu-4621",
    label: "6306 Sayılı Kanun Kapsamında Kira Yardımı Başvurusu – e-Devlet",
  },
  {
    href: "https://istanbulakdm.csb.gov.tr/kira-yardimi-104466",
    label: "İstanbul Kentsel Dönüşüm Kira Yardımı Bilgilendirmesi",
  },
  { href: "https://www.kdb.gov.tr/", label: "Kentsel Dönüşüm Başkanlığı" },
  { href: "https://www.mevzuat.gov.tr/", label: "6306 Sayılı Kanun ve Uygulama Yönetmeliği" },
];

const FAQ = [
  {
    q: "İstanbul'da kentsel dönüşüm kira yardımına kimler başvurabilir?",
    a: "6306 sayılı Kanun kapsamında riskli yapıdan tahliye edilen malikler ve kiracılar, mevzuattaki şartları sağlamaları hâlinde kira yardımına başvurabilir. Uygunluk, başvuru sırasında ilgili kurum tarafından değerlendirilir.",
  },
  {
    q: "2026 yılı kira yardımı tutarı ne kadar?",
    a: "Kira yardımının tutarı ve süresi resmi kararlarla dönemsel olarak belirlenir. Güncel tutarı Çevre, Şehircilik ve İklim Değişikliği İstanbul İl Müdürlüğü'nün kira yardımı bilgilendirme sayfasından ve e-Devlet'teki başvuru ekranından kontrol etmenizi öneririz.",
  },
  {
    q: "Kira yardımı başvurusu nereden yapılır?",
    a: "Başvuru, e-Devlet üzerindeki \"6306 Sayılı Kanun Kapsamında Kira Yardımı Başvurusu\" hizmetinden yapılabilir. İstanbul'a özel açıklamalar için İl Müdürlüğü'nün resmi sayfasına bakabilirsiniz.",
  },
  {
    q: "Devlet kira yardımı dışında müteahhitten kira desteği alınabilir mi?",
    a: "Bu, malikler ile yüklenici arasındaki anlaşmaya bağlıdır. Yüklenicinin inşaat süresince kira desteği verip vermeyeceği, veriyorsa tutarı ve süresi sözleşmede açıkça yazılmalıdır.",
  },
  {
    q: "Hacıosmanoğlu Yapı kira yardımı başvurusunu yapar mı?",
    a: "Kira yardımı başvurusu ve kararı ilgili kamu kurumlarına aittir. Biz kentsel dönüşüm sürecinde binanız için ücretsiz keşif yapıyor, başvuru aşamasında güncel koşulları sizinle birlikte kontrol ediyoruz.",
  },
];

export default async function KentselDonusumIstanbulKiraYardimiPage() {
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
              Kentsel Dönüşüm İstanbul Kira Yardımı 2026
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binası riskli yapı olarak belirlenen ve evini boşaltmak zorunda kalan bina sahiplerinin en çok sorduğu
              konulardan biri kentsel dönüşüm istanbul kira yardımı 2026 dönemidir: kimler yararlanabilir, başvuru
              nereden yapılır, güncel tutar nereden öğrenilir? Bu sayfada sorularınızın yanıtlarını ve yalnızca resmi
              kurumlara ait başvuru bağlantılarını bir araya getirdik.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değil, Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir
              yapı firmasıdır. Kira yardımına ilişkin kararlar ilgili kamu kurumlarına aittir.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da kira yardımı kimler için?
              </h2>
              <p>
                Kira yardımı, 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamındaki
                devlet desteklerinden biridir. Riskli yapıdan tahliye edilen malikler ve kiracılar, mevzuatta aranan
                şartları taşıyorsa başvurabilir. Yardımın tutarı ve süresi her yıl aynı kalmaz; resmi kararlarla
                dönemsel olarak belirlenir. Bu nedenle 2026 için geçerli rakamları bu sayfada vermiyor, sizi doğrudan
                resmi kaynağa yönlendiriyoruz.
              </p>
              <p>
                Kira yardımı dışında, aynı Kanun kapsamında kredi faiz desteği ile bazı harç, vergi ve ücret muafiyetleri
                de bulunur. Bu desteklerin tamamını{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda resmi bağlantılarıyla birlikte anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                İstanbul&apos;da kira yardımına ilişkin açıklamalar Çevre, Şehircilik ve İklim Değişikliği İstanbul İl
                Müdürlüğü tarafından yayımlanır; başvuru ise e-Devlet üzerinden yapılabilir. Yardım riskli yapıdan
                tahliye edilenlere yönelik olduğu için süreç, binanız için yapılan riskli yapı tespitiyle başlar. Binanızın
                durumunu henüz bilmiyorsanız ön fikir edinmek için{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testini kullanabilirsiniz; bu test resmi tespitin yerini tutmaz.
              </p>
              <p>
                Malikler arasında karar aşamasındaysanız{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                hakkındaki yazımızı da okuyabilirsiniz. Devletin sağladığı yardımdan ayrı olarak, müteahhidin inşaat
                süresince kira desteği verip vermeyeceği tamamen sözleşmeye bağlıdır; bu konunun sözleşmede tutar ve
                süreyle açıkça yazılmasını öneririz.
              </p>
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h3 className="font-semibold text-ink">Resmi başvuru ve bilgilendirme bağlantıları</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {OFFICIAL_LINKS.map((l) => (
                    <li key={l.href} className="flex gap-3">
                      <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;te kurulan firmamız, 2010&apos;dan bu yana çalışmalarını Bakırköy&apos;de yoğunlaştırıyor.
                Zuhuratbaba Mahallesi&apos;ndeki Mine Apartmanı 2020 yılında tamamlanarak hak sahiplerine teslim edildi;{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki projemizin
                </Link>{" "}
                inşaatı ise devam ediyor. Tüm binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Kira yardımı, dönüşüm sürecinin tahliye aşamasıyla ilgilidir. Bizimle süreç ücretsiz keşifle başlar;
                ardından zemin etüdü ve teknik analiz, kat karşılığı veya nakit anlaşma, yasal izinler, yıkım ve inşaat
                gelir, iş anahtar teslimiyle tamamlanır. Toplam süre binanın büyüklüğüne ve ruhsat sürecine göre
                değiştiği için takvimi keşif sonrasında sözleşmeyle netleştiriyoruz. İstanbul genelindeki hizmetimizin
                özeti için{" "}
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
              Binanızın dönüşümü için bize ulaşın
            </h2>
            <p className="mt-4 text-porcelain/75">
              Kira yardımı ve dönüşüm süreciyle ilgili sorularınızı birlikte konuşalım. Telefon, WhatsApp veya e-posta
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
            Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır. Kira yardımının şartları, tutarı ve süresi değişebilir;
            güncel bilgi için resmi kurumların sayfalarını kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
