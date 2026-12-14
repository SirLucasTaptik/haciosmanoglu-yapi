import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/ibb-kentsel-donusum-bakirkoy";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "İBB Kentsel Dönüşüm Bakırköy";
const DESCRIPTION =
  "İBB kentsel dönüşüm Bakırköy: İBB Kentsel Dönüşüm Masası, belediye ve e-Devlet adımları, yapı firmasının rolü ve Bakırköy'deki projelerimiz.";

export const metadata: Metadata = {
  title: { absolute: "İBB Kentsel Dönüşüm Bakırköy | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "İBB Kentsel Dönüşüm Bakırköy | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Hacıosmanoğlu Yapı, İBB'ye bağlı bir kurum mu?",
    a: "Hayır. Hacıosmanoğlu Yapı, Bakırköy'de çalışan özel bir yapı firmasıdır. İstanbul Büyükşehir Belediyesi'nin kentsel dönüşüm hizmetleri için resmi İBB Kentsel Dönüşüm kaynaklarına başvurulur; biz binanızın keşfi, anlaşma ve inşaat tarafında yanınızda oluruz.",
  },
  {
    q: "İBB Kentsel Dönüşüm Masası hangi konularda yardımcı olur?",
    a: "Masa; kentsel dönüşüm süreçleri hakkında bilgi, teknik ve hukuki konularda yönlendirme, uzlaşma süreçleri hakkında bilgilendirme ve ilgili kurumlarla koordinasyon konularında destek sunar. Güncel bilgi için kentseldonusum.ibb.istanbul adresine bakabilirsiniz.",
  },
  {
    q: "Riskli yapı tespiti için nereye başvurulur?",
    a: "Resmi riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kuruluşlarca yapılır ve bu hizmete e-Devlet üzerinden ulaşılabilir. Bakırköy'deki belediye işlemleri için Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü ile görüşebilirsiniz.",
  },
  {
    q: "Binamı yerinde incelemeniz ücretli mi?",
    a: "Hayır. Bakırköy'deki binanızı yerinde inceliyor ve ön değerlendirmeyi ücretsiz yapıyoruz.",
  },
  {
    q: "Hangi anlaşma seçeneklerini sunuyorsunuz?",
    a: "Malikler için kat karşılığı ve nakit anlaşma seçeneklerini anlatıyor, binanıza uygun olanı birlikte değerlendiriyoruz.",
  },
];

export default async function IbbKentselDonusumBakirkoyPage() {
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
            <SectionEyebrow>Bakırköy</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              İBB Kentsel Dönüşüm Bakırköy
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              İBB kentsel dönüşüm Bakırköy araştırması yapan malikler genellikle aynı soruyla başlar: Hangi işlem
              İstanbul Büyükşehir Belediyesi&apos;ne, hangisi ilçe belediyesine, hangisi yapı firmasına aittir? Bu
              sayfada resmi kurumların rolünü kısaca özetliyor, Hacıosmanoğlu Yapı olarak Bakırköy&apos;de hangi
              aşamalarda yanınızda olduğumuzu anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı özel bir yapı firmasıdır; İBB&apos;nin ya da Bakırköy Belediyesi&apos;nin bir
              birimi değildir. Resmi bilgi için aşağıda verdiğimiz kurum bağlantılarını kullanabilirsiniz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy için İBB kentsel dönüşüm kaynakları
              </h2>
              <p>
                İstanbul Büyükşehir Belediyesi bünyesindeki Kentsel Dönüşüm Masası, dönüşüm süreçleri hakkında bilgi
                almak, teknik ve hukuki konularda yönlendirilmek ve uzlaşma süreçleri hakkında bilgilendirilmek isteyen
                vatandaşlara yardımcı olur. Bakırköy&apos;de oturan bir malik olarak İstanbul geneline ait bu bilgilere{" "}
                <a href="https://kentseldonusum.ibb.istanbul/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  İBB Kentsel Dönüşüm
                </a>{" "}
                sitesinden ulaşabilirsiniz.
              </p>
              <p>
                İlçeye özgü belediye işlemleri ise Bakırköy Belediyesi&apos;nde yürür. Müdürlüğün iletişim bilgilerini
                ve görüşmeye giderken yanınıza almanız gerekenleri{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda topladık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Dönüşümün ilk resmi adımı genellikle riskli yapı tespitidir. Bu tespit, Bakanlık tarafından
                lisanslandırılmış kuruluşlarca yapılır ve başvuruya{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden de ulaşılabilir. Kira yardımı gibi destekler ise güncel mevzuattaki koşullara bağlıdır;
                başvurmadan önce resmi kaynaklardan bilgi almak gerekir.
              </p>
              <p>
                Bakırköy&apos;deki apartmanlarda süreci en çok etkileyen konu, maliklerin ortak karar almasıdır. Kararın
                arsa payları oranında alınmasını anlatan{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımız bu aşamada yol gösterir. Resmi bağlantıların tamamı ve adım adım süreç için{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamıza göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;ten beri inşaat yapan firmamız, 2010&apos;dan bu yana çalışmalarını Bakırköy&apos;de
                yoğunlaştırıyor. Kartaltepe&apos;de İncirli Caddesi No:16&apos;daki Defne Apartmanı ile Zuhuratbaba
                Mahallesi Zümrütbahçe Sokak No:11&apos;deki Mine Apartmanı 2023&apos;te, Yeni İncirli Yolu
                No:23&apos;teki Mine Apartmanı 2020&apos;de hak sahiplerine teslim edildi. Şu anda{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki projemizin
                </Link>{" "}
                inşaatı sürüyor. Diğer binalarımız için{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfamıza bakabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi adımlar ilgili kurumlarda ilerlerken biz inşaat tarafını üstleniyoruz: ücretsiz keşif, zemin
                etüdü, kat karşılığı veya nakit anlaşma, ruhsat ve yıkım, inşaat ve anahtar teslimi. Çalışma boyunca
                şantiyeden fotoğraflarla ilerlemeyi paylaşıyoruz. Sürenin ne kadar olacağı binanın büyüklüğüne,
                maliklerin uzlaşmasına ve ruhsat işlemlerine bağlıdır; bu yüzden takvimi keşiften sonra netleştirip
                sözleşmeye yazıyoruz. İstanbul genelindeki yaklaşımımız için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasını okuyabilirsiniz.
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
              Bakırköy&apos;deki binanız için konuşalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              Resmi süreçle ilgili kafanızdaki soruları ve binanızın durumunu birlikte değerlendirelim. Arayın ya da
              WhatsApp&apos;tan yazın; ücretsiz keşif için uygun bir gün belirleyelim.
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
