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
  "İBB kentsel dönüşüm Bakırköy: İBB Kentsel Dönüşüm Masası, belediye ve Bakanlığın rolleri, Bakırköy'de dönüşüm adımları ve ücretsiz keşif.";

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
    q: "İBB Kentsel Dönüşüm Masası Bakırköy'deki bina sahiplerine ne konuda yardımcı olur?",
    a: "İstanbul Büyükşehir Belediyesi'nin Kentsel Dönüşüm Masası; dönüşüm süreçleri hakkında bilgi, teknik ve hukuki konularda yönlendirme, uzlaşma süreçleri hakkında bilgilendirme ve ilgili kurumlarla koordinasyon konularında destek sunar. Güncel hizmetler için kentseldonusum.ibb.istanbul adresini kontrol edebilirsiniz.",
  },
  {
    q: "Riskli yapı tespitini İBB mi yapar?",
    a: "Resmi riskli yapı tespiti, 6306 sayılı Kanun kapsamında Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır; bu hizmete e-Devlet üzerinden de ulaşılabilir. İBB ve Bakırköy Belediyesi ise bilgi ve yönlendirme tarafında başvurabileceğiniz kurumlardır.",
  },
  {
    q: "Hacıosmanoğlu Yapı İBB ile bağlantılı bir kurum mu?",
    a: "Hayır. Hacıosmanoğlu Yapı, ofisi Bakırköy Kartaltepe'de bulunan özel bir yapı firmasıdır. Resmi başvurular ve kararlar kamu kurumlarına aittir; biz bina sahiplerine keşif, proje ve inşaat aşamalarında hizmet veriyoruz.",
  },
  {
    q: "Bakırköy'deki binam için nereden başlamalıyım?",
    a: "Önce binanızın durumunu öğrenmek için resmi kanallardan bilgi alabilir, ardından bizden ücretsiz keşif talep edebilirsiniz. Binayı yerinde inceleyip kat karşılığı ya da nakit anlaşma seçeneklerini sizinle paylaşırız.",
  },
];

export default async function IbbKentselDonusumBakirkoyPage() {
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
            <SectionEyebrow>Bakırköy</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              İBB Kentsel Dönüşüm Bakırköy
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              &quot;İBB kentsel dönüşüm Bakırköy&quot; diye arama yapan bina sahiplerinin çoğu aynı soruyu soruyor:
              Bakırköy&apos;deki eski binam için hangi kuruma gitmeliyim, İstanbul Büyükşehir Belediyesi bu süreçte ne
              yapar? Bu sayfada İBB, Bakırköy Belediyesi ve Bakanlığın görevlerini sade bir dille ayırıyor, ardından
              inşaat tarafında sizi neler beklediğini anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir ve İBB adına işlem yapmaz; Bakırköy&apos;de kentsel
              dönüşüm projeleri yürüten özel bir yapı firmasıdır.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy için İBB kentsel dönüşüm desteği
              </h2>
              <p>
                İstanbul Büyükşehir Belediyesi&apos;nin Kentsel Dönüşüm Masası, şehrin tamamında olduğu gibi
                Bakırköy&apos;de de vatandaşların dönüşümle ilgili sorularına yanıt aradığı resmi noktalardan biridir.
                Masadan dönüşüm süreçleri hakkında bilgi, teknik ve hukuki konularda yönlendirme, malikler arası uzlaşma
                hakkında bilgilendirme ve ilgili kurumlarla koordinasyon desteği alınabilir. Güncel hizmetler ve başvuru
                kanalları için resmi{" "}
                <a href="https://kentseldonusum.ibb.istanbul/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  İBB Kentsel Dönüşüm
                </a>{" "}
                sitesini takip etmenizi öneririz.
              </p>
              <p>
                İBB&apos;nin desteği bilgilendirme ve yönlendirme odaklıdır; binanızın yıkılıp yeniden yapılması için
                malik kararı, proje, ruhsat ve inşaat adımlarının ayrıca planlanması gerekir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Bakırköy&apos;de dönüşüm sürecinde üç farklı kamu tarafı vardır ve sorunuzu doğru yere iletmek zaman
                kazandırır. Resmi riskli yapı tespiti, 6306 sayılı Kanun kapsamında Bakanlık tarafından lisanslandırılmış
                kuruluşlarca yapılır; bu hizmete{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden de ulaşabilirsiniz. İlçe düzeyindeki sorular için Bakırköy Belediyesi bünyesindeki birimin
                adres ve iletişim bilgilerini{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda derledik. İstanbul geneline dair yönlendirme ihtiyacında ise İBB&apos;nin Kentsel Dönüşüm
                Masası devreye girer.
              </p>
              <p>
                Malikler arasında henüz karar alınmadıysa, 2023 düzenlemesiyle getirilen{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                hakkındaki yazımızı okuyabilirsiniz. Devlet destekleri, kira yardımı ve resmi kaynak bağlantılarının
                tamamı için{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamıza göz atın.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984 yılında kurulan Hacıosmanoğlu Yapı, 2010&apos;dan bu yana çalışmalarını Bakırköy&apos;de
                sürdürüyor; ofisimiz Kartaltepe&apos;de, İncirli Caddesi üzerinde bulunuyor. Zuhuratbaba
                Mahallesi&apos;ndeki Mine Apartmanı (Yeni İncirli Yolu No:23) 2020&apos;de tamamlanıp hak sahiplerine
                teslim edildi. Halen inşaatı devam eden{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesi projemizi
                </Link>{" "}
                ve diğer binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Kamu kurumlarındaki işlemler kendi akışında ilerlerken, inşaat tarafındaki yolculuk bizimle ücretsiz bir
                keşifle başlar. Binanızı yerinde inceler, ön değerlendirmemizi paylaşırız. Sonrasında zemin etüdü ve
                teknik analiz, kat karşılığı ya da nakit anlaşma, yasal izinler, yıkım ve inşaat aşamaları gelir; süreç
                anahtar teslimle tamamlanır.
              </p>
              <p>
                Toplam süre binanın büyüklüğüne ve ruhsat sürecine bağlı olduğundan, net takvimi keşiften sonra ve
                sözleşmeyle birlikte belirliyoruz. İstanbul genelindeki hizmetimizin özetini{" "}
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
              Bakırköy&apos;deki binanız için bize ulaşın
            </h2>
            <p className="mt-4 text-porcelain/75">
              Resmi kurumlardan bilgi aldıktan sonra binanız için atılacak adımları birlikte planlayalım. Telefon,
              WhatsApp veya e-posta ile ulaşın; ücretsiz keşif randevunuzu oluşturalım.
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
            Kurumlara ait bilgiler bilgilendirme amaçlıdır; değişmiş olabileceğinden güncel bilgi için İBB ve ilgili
            kurumların resmi web sitelerini kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
