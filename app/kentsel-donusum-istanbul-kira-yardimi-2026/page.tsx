import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul-kira-yardimi-2026";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm İstanbul Kira Yardımı 2026";
const DESCRIPTION =
  "İstanbul'da kentsel dönüşümde kira yardımına kimlerin başvurabileceği, başvurunun nereden yapıldığı ve güncel tutarların hangi resmi kaynaklardan öğrenileceği.";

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

const FAQ = [
  {
    q: "2026 yılında kira yardımı tutarı ne kadar?",
    a: "Tutar ve süreler dönemsel olarak resmi kararlarla belirlenir. Bu nedenle sayfamızda rakam vermiyoruz; güncel tutarı Bakanlığın İstanbul kira yardımı bilgilendirme sayfasından ya da e-Devlet başvuru ekranından öğrenebilirsiniz.",
  },
  {
    q: "Kiracı olarak da kira yardımı alabilir miyim?",
    a: "Riskli yapıdan tahliye edilen malikler ve kiracılar, şartları sağlamaları hâlinde Bakanlık tarafından sağlanan kira yardımından yararlanabilir. Şartları sağlayıp sağlamadığınızı resmi başvuru kanallarından teyit etmeniz gerekir.",
  },
  {
    q: "Kira yardımı başvurusunu siz mi yapıyorsunuz?",
    a: "Başvuru hak sahibinin kendisi tarafından resmi kanallardan yapılır. Biz bir yapı firması olarak, bizimle çalışan maliklerle güncel koşulları başvuru aşamasında birlikte kontrol ediyor ve gerekli belgeler konusunda yol gösteriyoruz.",
  },
  {
    q: "Devlet kira yardımı dışında müteahhitten kira desteği istenebilir mi?",
    a: "Bu, malikler ile yüklenici arasındaki anlaşmaya bağlıdır. Yüklenicinin inşaat süresince kira desteği verip vermeyeceği, veriyorsa tutarı ve süresi sözleşmeye açıkça yazılmalıdır.",
  },
];

export default async function KentselDonusumIstanbulKiraYardimi2026Page() {
  const contact = await getContactInfo();
  const jsonLd = [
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
            <SectionEyebrow>İstanbul</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Kentsel Dönüşüm İstanbul Kira Yardımı 2026
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binası dönüşüme girecek ailelerin ilk sorularından biri, inşaat süresince nerede oturacaklarıdır. Kentsel
              dönüşüm İstanbul kira yardımı 2026 konusunu araştıranlar için bu sayfada yardımın ne olduğunu, kimlerin
              başvurabileceğini, başvurunun hangi resmi kanallardan yapıldığını ve güncel tutarı nereden
              öğrenebileceğinizi sade bir dille anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; kira yardımı başvurularını almaz ve ödeme yapmaz.
              Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir yapı firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da kentsel dönüşüm kira yardımı nedir?
              </h2>
              <p>
                6306 sayılı Kanun kapsamında, gerekli şartları sağlayan hak sahipleri için çeşitli destek mekanizmaları
                bulunur; kira yardımı bunlardan biridir. Riskli yapıdan tahliye edilen malikler ve kiracılar, şartları
                sağlamaları hâlinde Bakanlık tarafından sağlanan bu yardımdan yararlanabilir. Kanun ve uygulama
                yönetmeliğinin güncel metnine{" "}
                <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  mevzuat.gov.tr
                </a>{" "}
                üzerinden ulaşabilirsiniz.
              </p>
              <p>
                2026 yılı için geçerli tutar, süre ve başvuru koşulları resmi kararlarla belirlenir ve değişebilir. Bu
                yüzden sayfamızda rakam paylaşmıyor, sizi doğrudan resmi kaynaklara yönlendiriyoruz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <p>Başvuru ve bilgilendirme için kullanabileceğiniz resmi adresler şunlardır:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <a
                    href="https://www.turkiye.gov.tr/csb-kentsel-donusum-kira-yardimi-basvurusu-4621"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    6306 Sayılı Kanun Kapsamında Kira Yardımı Başvurusu – e-Devlet
                  </a>
                </li>
                <li>
                  <a
                    href="https://istanbulakdm.csb.gov.tr/kira-yardimi-104466"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    İstanbul Kentsel Dönüşüm Kira Yardımı Bilgilendirmesi
                  </a>
                </li>
                <li>
                  <a href="https://www.kdb.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Kentsel Dönüşüm Başkanlığı
                  </a>
                </li>
                <li>
                  <a href="https://kentseldonusum.ibb.istanbul/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    İBB Kentsel Dönüşüm
                  </a>
                </li>
              </ul>
              <p>
                Kira yardımı tek başına düşünülmemeli; binanın riskli yapı tespiti, maliklerin ortak kararı ve tahliye
                takvimiyle birlikte planlanmalıdır. Riskli yapılarda kararın arsa payları oranında alınabildiğini anlatan{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımız ile kira yardımı, kredi faiz desteği ve muafiyetleri de kapsayan{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                bu süreçte işinizi kolaylaştırır.
              </p>
              <p>
                Devletin sağladığı kira yardımından ayrı olarak, yüklenicinin inşaat süresince kira desteği verip
                vermeyeceği de malikler ile firma arasındaki anlaşmaya bağlıdır. Böyle bir destek konuşulduysa tutarı ve
                süresi mutlaka sözleşmeye yazılmalıdır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;ten bu yana inşaat yapan, 2010&apos;dan bu yana çalışmalarını Bakırköy&apos;de yoğunlaştıran bir
                aile firmasıyız. Bakırköy&apos;de 2023&apos;te Defne Apartmanı&apos;nı (İncirli Caddesi No:16) ve Mine
                Apartmanı&apos;nı (Zümrütbahçe Sokak No:11), 2020&apos;de ise Yeni İncirli Yolu No:23&apos;teki Mine
                Apartmanı&apos;nı hak sahiplerine teslim ettik. Devam eden ve tamamlanan tüm binalarımız{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında yer alıyor.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Süreç ücretsiz keşifle başlar; ardından zemin etüdü, kat karşılığı veya nakit anlaşma, ruhsat ve yıkım,
                inşaat ve anahtar teslimi gelir. Kira yardımı açısından en kritik dönem, tahliye ile anahtar teslimi
                arasındaki süredir. Bu süre binanın büyüklüğüne, maliklerin anlaşmasına ve ruhsat işlemlerine bağlı
                olduğu için net takvimi keşiften sonra çıkarıyor ve sözleşmeye yazıyoruz. Bizimle çalışan maliklerle kira
                yardımının güncel koşullarını başvuru aşamasında birlikte kontrol ediyoruz. İstanbul genelindeki
                çalışmalarımız için{" "}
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
              Binanız için ücretsiz keşif
            </h2>
            <p className="mt-4 text-porcelain/75">
              Tahliye ve kira planınızı gerçekçi bir takvime göre yapabilmeniz için önce binanızı yerinde inceleyelim.
              Arayın veya WhatsApp&apos;tan yazın; keşif randevunuzu birlikte belirleyelim.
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
