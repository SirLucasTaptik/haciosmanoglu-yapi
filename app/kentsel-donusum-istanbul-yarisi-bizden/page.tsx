import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul-yarisi-bizden";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm İstanbul Yarısı Bizden";
const DESCRIPTION =
  "Kentsel dönüşüm İstanbul Yarısı Bizden desteği nedir, güncel şartlar hangi resmi kaynaktan öğrenilir ve dönüşüm sürecinizi nasıl planlarsınız?";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm İstanbul Yarısı Bizden | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm İstanbul Yarısı Bizden | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const OFFICIAL_LINKS = [
  { href: "https://www.kdb.gov.tr/", label: "Kentsel Dönüşüm Başkanlığı" },
  { href: "https://istanbulakdm.csb.gov.tr/", label: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı – İstanbul" },
  { href: "https://www.turkiye.gov.tr/", label: "e-Devlet Kapısı" },
  { href: "https://www.mevzuat.gov.tr/", label: "6306 Sayılı Kanun ve Uygulama Yönetmeliği" },
];

const FAQ = [
  {
    q: "Yarısı Bizden desteğinin güncel tutarını ve şartlarını nereden öğrenebilirim?",
    a: "Destek tutarları, hibe ve kredi oranları ile başvuru şartları resmi kurumlar tarafından açıklanır ve zaman içinde değişebilir. En doğru bilgi için Kentsel Dönüşüm Başkanlığı'nın ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın resmi duyurularını ve e-Devlet'i kontrol etmenizi öneririz.",
  },
  {
    q: "Hacıosmanoğlu Yapı Yarısı Bizden başvurusunu sonuçlandırabilir mi?",
    a: "Hayır. Biz bir kamu kurumu değiliz; devlet desteğini vermiyor ve başvuruları sonuçlandırmıyoruz. Bakırköy'de kentsel dönüşüm projeleri yürüten özel bir yapı firmasıyız. Bizimle çalışan maliklerle resmi koşulları birlikte gözden geçiriyor, dönüşüm takvimini bu koşullara göre planlıyoruz.",
  },
  {
    q: "Binamın riskli olup olmadığını bilmiyorum, nereden başlamalıyım?",
    a: "Resmi sonuç, Bakanlık tarafından lisanslandırılmış kuruluşların yaptığı riskli yapı tespitiyle ortaya çıkar. Ön fikir edinmek için sitemizdeki \"Binam riskli mi?\" testini kullanabilir, ardından ücretsiz keşif için bizi arayabilirsiniz.",
  },
  {
    q: "Devlet desteği kat karşılığı anlaşma yapmama engel olur mu?",
    a: "Hangi destek modelinin hangi anlaşma türüyle birlikte kullanılabileceği resmi şartlara bağlıdır. Kat karşılığı ve nakit anlaşma seçeneklerini keşif sonrasında anlatıyor, kararınızı vermeden önce güncel koşulları resmi kaynaktan teyit etmenizi öneriyoruz.",
  },
];

export default async function KentselDonusumIstanbulYarisiBizdenPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: TITLE,
      description: DESCRIPTION,
      serviceType: "Kentsel dönüşüm",
      areaServed: "İstanbul",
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
            <SectionEyebrow>İstanbul</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Kentsel Dönüşüm İstanbul Yarısı Bizden
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşüm İstanbul Yarısı Bizden desteğini araştıran malikler genellikle aynı soruları sorar: Bu
              destek nedir, binam kapsama girer mi, başvuruyu nereden yaparım? Bu sayfada konuyu sade bir dille
              özetliyor, güncel bilgiyi hangi resmi kaynaklardan öğrenebileceğinizi ve dönüşüm sürecinizi nasıl
              planlayabileceğinizi anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; devlet desteğini vermez ve başvuruları
              sonuçlandırmaz. Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir yapı firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul için &quot;Yarısı Bizden&quot; ne anlama geliyor?
              </h2>
              <p>
                &quot;Yarısı Bizden&quot;, İstanbul&apos;daki riskli yapıların dönüşümünü hızlandırmak için devlet
                tarafından duyurulan destek modelinin adıdır. Adı, dönüşüm maliyetinin önemli bir kısmının devlet
                desteğiyle karşılanması fikrinden gelir. Ancak destek tutarı, hibe ve kredi oranı, kimlerin
                yararlanabileceği ve başvuru tarihleri resmi kurumlar tarafından belirlenir ve zaman içinde
                güncellenebilir.
              </p>
              <p>
                Bu nedenle sitemizde bir rakam ya da kesin şart yazmıyoruz. İnternette gördüğünüz bir tutarı bütçe
                planınıza koymadan önce mutlaka aşağıda listelediğimiz resmi kaynaklardan teyit edin.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul özelinde dikkat edilmesi gerekenler
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Destekler, 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamındaki
                  riskli yapılarla ilgilidir. Binanızın önce lisanslı bir kuruluş tarafından incelenmesi gerekir. Ön fikir
                  için{" "}
                  <Link href="/binam-riskli-mi" className={linkClass}>
                    Binam riskli mi?
                  </Link>{" "}
                  testimizi kullanabilirsiniz.
                </li>
                <li>
                  Kat malikleri arasında karar alınması gerekir. Hangi çoğunluğun yettiğini{" "}
                  <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                    salt çoğunluk kuralı
                  </Link>{" "}
                  yazımızda anlattık.
                </li>
                <li>
                  Bakırköy&apos;deki binalar için yerel kurumların iletişim bilgilerini{" "}
                  <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                    Bakırköy Kentsel Dönüşüm Müdürlüğü
                  </Link>{" "}
                  sayfamızda derledik.
                </li>
                <li>
                  Devlet desteği ile yüklenicinin sözleşmede vereceği taahhütler farklı şeylerdir. Yüklenicinin
                  üstlendiği her yükümlülük sözleşmeye açıkça yazılmalıdır.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Hacıosmanoğlu Yapı 1984 yılında kuruldu. 1984 ile 2010 yılları arasında Bağcılar, Güneşli ve Güngören
                bölgelerinde kentsel dönüşüm projeleri yürüttük; 2010&apos;dan bu yana işlerimizi Bakırköy&apos;de
                yoğunlaştırıyoruz. Tamamladığımız ve devam eden binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  Projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz. İstanbul genelindeki yaklaşımımızı{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasında anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Bir binanın dönüşümü, destek başvurusundan bağımsız olarak belirli adımlardan geçer. Bizimle
                çalışan maliklerle süreci şu sırayla planlıyoruz:
              </p>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Ücretsiz keşif: binanın yerinde incelenmesi ve ön değerlendirme</li>
                <li>Riskli yapı tespiti ve gerekli teknik incelemeler</li>
                <li>Kat karşılığı veya nakit anlaşma seçeneklerinin konuşulması ve sözleşme</li>
                <li>Resmi destek ve başvuru koşullarının güncel kaynaklardan birlikte kontrol edilmesi</li>
                <li>Tahliye, yıkım ve ruhsat işlemleri</li>
                <li>İnşaat ve anahtar teslimi</li>
              </ol>
              <p>
                Toplam süre; binanın büyüklüğüne, maliklerin karar alma hızına ve resmi işlemlerin takvimine göre
                değişir. Bu yüzden keşif öncesinde kesin bir süre vermiyoruz. Tüm aşamaların ayrıntısını{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Resmi kaynaklar</h2>
              <p>
                Yarısı Bizden desteğiyle ilgili güncel tutar, şart ve başvuru bilgisi için aşağıdaki resmi kaynakları
                takip edebilirsiniz:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                {OFFICIAL_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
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
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">İletişim</h2>
            <p className="mt-4 text-porcelain/75">
              Binanızın dönüşümünü devlet desteği koşullarıyla birlikte planlamak için önce binanızı yerinde
              inceleyelim. Hemen arayın veya WhatsApp&apos;tan yazın; ücretsiz keşif randevunuzu birlikte belirleyelim.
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
