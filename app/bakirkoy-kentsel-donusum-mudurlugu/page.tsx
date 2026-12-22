import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/bakirkoy-kentsel-donusum-mudurlugu";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy Kentsel Dönüşüm Müdürlüğü";
const DESCRIPTION =
  "Bakırköy Kentsel Dönüşüm Müdürlüğü adresi, telefonu ve resmi sitesi; görüşme öncesi hazırlanması gerekenler ve Bakırköy'de dönüşüm süreci.";

export const metadata: Metadata = {
  title: { absolute: "Bakırköy Kentsel Dönüşüm Müdürlüğü | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Bakırköy Kentsel Dönüşüm Müdürlüğü | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Bakırköy Kentsel Dönüşüm Müdürlüğü nerede?",
    a: "Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü'nün adresi Osmaniye Mahallesi, İsmail Erez Bulvarı No: 8, Bakırköy / İstanbul'dur. Ziyaret öncesinde 0212 414 97 00 numaralı telefondan ya da belediyenin resmi web sitesinden güncel bilgileri teyit etmenizi öneririz.",
  },
  {
    q: "Hacıosmanoğlu Yapı belediyenin bir birimi mi?",
    a: "Hayır. Hacıosmanoğlu Yapı, Bakırköy Kartaltepe'de ofisi bulunan özel bir yapı firmasıdır. Resmi başvurular ve kararlar ilgili kamu kurumlarına aittir; biz bina sahiplerine ücretsiz keşif, proje ve inşaat süreçlerinde destek veriyoruz.",
  },
  {
    q: "Riskli yapı tespiti için doğrudan müdürlüğe mi başvurmalıyım?",
    a: "6306 sayılı Kanun kapsamında riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kurum ve kuruluşlarca yapılır; ilgili hizmetlere e-Devlet üzerinden de ulaşılabilir. Hangi işlemin hangi kuruma ait olduğunu öğrenmek için müdürlükten bilgi almak faydalıdır.",
  },
  {
    q: "Müdürlükle görüşmeden önce hangi bilgileri hazırlamalıyım?",
    a: "Binanın tam adresi, ada ve parsel bilgisi, tapu kayıtları ve varsa daha önce yapılmış teknik raporlar görüşmeyi kolaylaştırır. Bu sayede sorularınıza daha net yanıt alabilirsiniz.",
  },
  {
    q: "Bakırköy'de binam için ücretsiz keşif nasıl talep ederim?",
    a: "Telefon, WhatsApp veya e-posta ile bize ulaşmanız yeterli. Binanızı yerinde inceler, ön değerlendirmeyi ve kat karşılığı ya da nakit anlaşma seçeneklerini sizinle paylaşırız.",
  },
];

export default async function BakirkoyKentselDonusumMudurluguPage() {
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
              Bakırköy Kentsel Dönüşüm Müdürlüğü
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Bakırköy Kentsel Dönüşüm Müdürlüğü, ilçedeki dönüşüm süreçleriyle ilgili resmi bilgi almak isteyen bina
              sahiplerinin ilk başvurduğu yerlerden biridir. Bu sayfada müdürlüğün iletişim bilgilerini, görüşmeye
              gitmeden önce hazırlamanız gerekenleri ve Bakırköy&apos;de dönüşüm kararı veren malikler için pratik bir
              yol haritasını bulabilirsiniz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değil, Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir
              yapı firmasıdır.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy Kentsel Dönüşüm Müdürlüğü iletişim bilgileri
              </h2>
              <p>
                Müdürlük, Bakırköy Belediyesi bünyesinde hizmet verir. Ziyaret etmeden önce çalışma saatlerini ve
                randevu gerekip gerekmediğini telefonla ya da resmi web sitesinden kontrol etmeniz zaman kazandırır.
              </p>
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h3 className="font-semibold text-ink">Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                    Osmaniye Mahallesi, İsmail Erez Bulvarı No: 8, Bakırköy / İstanbul
                  </li>
                  <li className="flex gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a href="tel:+902124149700" className="hover:text-gold-dark">
                      0212 414 97 00
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a href="mailto:kentseldonusum@bakirkoy.bel.tr" className="hover:text-gold-dark">
                      kentseldonusum@bakirkoy.bel.tr
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a
                      href="https://www.bakirkoy.bel.tr/tr/mudurluk/kentsel-donusum-mudurlugu/iletisim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Resmi web sitesi
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy Kentsel Dönüşüm Müdürlüğü görüşmesinden sonra ne olur?
              </h2>
              <p>
                Belediyedeki görüşme çoğu zaman sürecin başlangıcıdır; asıl uzun yol, binanın yeniden yapılmasına karar
                verildikten sonra başlar. Müdürlükten resmi adımları öğrenen malikler genellikle aynı sorularla karşılaşır:
                Binamız için hangi anlaşma modeli uygun? Komşularımızla nasıl ortak karara varırız? İnşaatı kime emanet
                edeceğiz ve süreci nasıl takip edeceğiz? Bu soruların yanıtı resmi kurumların değil, sizin ve
                çalışacağınız yapı firmasının vereceği kararlara bağlıdır.
              </p>
              <p>
                Bu noktada bizim rolümüz, resmi işlemleri kamu kurumlarına bırakıp inşaat tarafını baştan sona
                üstlenmektir. Önce binanıza gelip ücretsiz keşif yapar, ön değerlendirmemizi sizinle paylaşırız. Ardından
                kat karşılığı ya da nakit anlaşma seçeneklerini açıkça anlatır, maliklerin sorularını tek tek yanıtlarız.
                Anlaşmanın ardından ruhsat, yıkım ve inşaat aşamalarını yürütür, binayı anahtar teslim ederiz. İnşaat
                boyunca ilerlemeyi fotoğraflarla düzenli olarak paylaştığımız için şantiyeye her gün gelemeseniz de
                neler olduğunu bilirsiniz.
              </p>
              <p>
                Neden Hacıosmanoğlu Yapı? 1984&apos;te İrfan Cem Hacıosmanoğlu tarafından kurulan firmamız bugün ikinci
                nesilde Ömer Faruk Hacıosmanoğlu ile çalışıyor. 2010&apos;dan bu yana işlerimizi Bakırköy&apos;de
                yoğunlaştırdık; ofisimiz de ilçenin içinde, Kartaltepe&apos;de. İncirli Caddesi&apos;ndeki Defne
                Apartmanı ile Zümrütbahçe Sokak&apos;taki Mine Apartmanı 2023&apos;te teslim ettiğimiz binalar arasında.
                Projelerimizin yakınında olmak, malik toplantılarına kolayca katılmamızı ve şantiyeyi bizzat izlememizi
                sağlıyor. Bakırköy&apos;de kentsel dönüşüm kararı veren bir bina sahibiyseniz, tamamlanan binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında inceleyebilir, sorularınız için{" "}
                <Link href="/iletisim" className={linkClass}>
                  iletişim
                </Link>{" "}
                sayfamızdan ya da telefonla bize ulaşabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Kentsel dönüşümde her işlem aynı kuruma ait değildir. Resmi riskli yapı tespiti, 6306 sayılı Kanun
                kapsamında Bakanlık tarafından lisanslandırılmış kuruluşlarca yapılır ve bu hizmete{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden de ulaşılabilir. İstanbul genelinde bilgi ve yönlendirme için{" "}
                <a href="https://kentseldonusum.ibb.istanbul/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  İBB Kentsel Dönüşüm
                </a>{" "}
                kaynaklarına da bakabilirsiniz. Bu yüzden müdürlükle görüşürken sorunuzun hangi aşamaya ait olduğunu
                belirtmeniz, doğru birime yönlendirilmenizi kolaylaştırır.
              </p>
              <p>
                Görüşmeye giderken binanın açık adresini, ada ve parsel bilgisini, tapu kayıtlarını ve elinizde varsa
                önceki teknik raporları yanınıza alın. Malikler arasında karar aşamasındaysanız, 2023 değişikliğiyle
                gelen{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                hakkındaki yazımız da işinize yarayabilir. Başvurudan teslime kadar tüm adımları ve resmi kaynak
                bağlantılarını{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda topladık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;te kurulan firmamız, 2010&apos;dan bu yana çalışmalarını Bakırköy&apos;de yoğunlaştırıyor ve
                ofisimiz Kartaltepe&apos;de, İncirli Caddesi üzerinde. Zuhuratbaba Mahallesi&apos;ndeki Mine Apartmanı
                (Yeni İncirli Yolu No:23) 2020 yılında tamamlanarak hak sahiplerine teslim edildi.{" "}
                <Link href="/projeler/bakirkoy-yuce-tarla-cad-makkas" className={linkClass}>
                  Yüce Tarla Caddesi&apos;ndeki Makkas binamız
                </Link>{" "}
                da tamamlanarak teslim edildi.{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki projemizin
                </Link>{" "}
                inşaatı ise sürüyor. Diğer binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında görebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi işlemler kamu kurumlarında yürürken, inşaat tarafında süreç bizimle ücretsiz keşifle başlar:
                binayı yerinde inceler, ön değerlendirmeyi paylaşırız. Ardından zemin etüdü ve teknik analiz, kat
                karşılığı veya nakit anlaşma, yasal izinler, yıkım ve inşaat gelir; süreç anahtar teslimiyle tamamlanır.
                Süre binanın büyüklüğüne ve ruhsat sürecine göre değiştiği için kesin bir takvimi ancak keşif sonrasında
                ve sözleşmeyle birlikte netleştiriyoruz. İstanbul genelindeki hizmetimizin özeti için{" "}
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
              Bakırköy&apos;deki binanız için bize ulaşın
            </h2>
            <p className="mt-4 text-porcelain/75">
              Müdürlükten aldığınız bilgilerden sonra binanız için bir sonraki adımı birlikte planlayalım. Telefon,
              WhatsApp veya e-posta ile ulaşın; ücretsiz keşif için randevu oluşturalım.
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
            Müdürlüğe ait iletişim bilgileri bilgilendirme amaçlıdır; değişmiş olabileceğinden güncel bilgi için Bakırköy
            Belediyesi&apos;nin resmi web sitesini kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
