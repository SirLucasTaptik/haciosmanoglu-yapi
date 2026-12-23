import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/bakirkoy-kentsel-donusum-rehberi";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi: Süreç, Başvuru, Devlet Destekleri ve Bakırköy Kentsel Dönüşüm Firmaları";
const DESCRIPTION =
  "Bakırköy kentsel dönüşüm süreci nasıl işler? Riskli yapı tespiti, müteahhit seçimi, devlet destekleri ve resmi başvuru süreçleri hakkında bilgi alın.";

export const metadata: Metadata = {
  title: { absolute: "Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi | Hacıosmanoğlu Yapı" },
  description: DESCRIPTION,
  keywords: [
    "Bakırköy kentsel dönüşüm",
    "Bakırköy kentsel dönüşüm firması",
    "Bakırköy kentsel dönüşüm firmaları",
    "İstanbul kentsel dönüşüm",
    "riskli yapı tespiti",
    "kentsel dönüşüm kira yardımı",
    "Bakırköy kentsel dönüşüm müdürlüğü",
    "kentsel dönüşüm avukatı Bakırköy",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    title: "Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi | Hacıosmanoğlu Yapı",
    description: DESCRIPTION,
    url: PATH,
    images: ["/projects/defne-apt.jpg"],
  },
};

const TOC = [
  { id: "neden-onemli", label: "Neden önemli?" },
  { id: "surec", label: "Süreç nasıl işler?" },
  { id: "firma-secimi", label: "Firma seçimi" },
  { id: "basvuru-teklif-fiyat", label: "Başvuru, teklif ve fiyat" },
  { id: "istanbul-kentsel-donusum", label: "İstanbul kentsel dönüşüm" },
  { id: "belediye", label: "Bakırköy Kentsel Dönüşüm Müdürlüğü" },
  { id: "ibb", label: "İBB'nin rolü" },
  { id: "devlet-destekleri", label: "Devlet destekleri" },
  { id: "istanbul-kentsel-donusum-destegi", label: "İstanbul kentsel dönüşüm desteği" },
  { id: "hukuki-surec", label: "Hukuki süreç" },
  { id: "sss", label: "Sıkça sorulan sorular" },
];

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Binanın mevcut durumunun değerlendirilmesi",
    body: (
      <>
        <p>
          İlk aşamada binanın mevcut fiziksel durumu, yapı yaşı, taşıyıcı sistemi ve teknik özellikleri değerlendirilir.
        </p>
        <p>Bu ön inceleme, binanın yenilenme ihtiyacının ve izlenebilecek teknik yolun belirlenmesine yardımcı olur.</p>
      </>
    ),
  },
  {
    title: "Riskli yapı tespitinin yapılması",
    body: (
      <>
        <p>
          6306 sayılı Kanun kapsamında resmi riskli yapı tespiti, Bakanlık tarafından lisanslandırılmış kurum ve
          kuruluşlar aracılığıyla gerçekleştirilir. Tespit sürecinde binanın teknik özellikleri ve ilgili mevzuatta
          belirtilen kriterler değerlendirilir.
        </p>
        <p>Riskli yapı tespiti ve başvuru süreçleri hakkında resmi bilgiye e-Devlet üzerinden ulaşabilirsiniz:</p>
        <LinkList
          links={[
            {
              href: "https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609",
              label: "Riskli Yapı Tespiti – e-Devlet",
            },
            { href: "https://www.turkiye.gov.tr/csb-ebasvuru-2773", label: "Riskli Yapı Tespitine İtiraz – e-Devlet" },
          ]}
        />
      </>
    ),
  },
  {
    title: "Maliklerin bilgilendirilmesi ve sözleşme süreci",
    body: (
      <>
        <p>
          Kentsel dönüşümde bina maliklerinin haklarının, yükümlülüklerinin ve proje koşullarının anlaşılması önemlidir.
          Bu aşamada şu konular detaylı şekilde değerlendirilmelidir:
        </p>
        <Bullets
          items={[
            "Bağımsız bölümlerin mevcut durumu",
            "Arsa payları ve mülkiyet bilgileri",
            "Yeni projedeki bağımsız bölüm dağılımı",
            "İnşaat süresi ve teslim koşulları",
            "Teknik şartname",
            "Sözleşme hükümleri",
            "Gecikme ve teminat koşulları",
          ]}
        />
        <p>
          Sözleşme imzalanmadan önce hukuki değerlendirme yapılması ve gerektiğinde kentsel dönüşüm alanında çalışan bir
          avukattan destek alınması önerilir.
        </p>
      </>
    ),
  },
  {
    title: "Mimari proje ve ruhsat süreci",
    body: (
      <>
        <p>
          Binanın bulunduğu parselin imar durumu ve ilgili plan notları incelenerek yeni yapı için mimari ve mühendislik
          projeleri hazırlanır.
        </p>
        <p>
          Proje sürecinde ilgili belediyenin imar koşulları, yapılaşma hakları, otopark, yangın güvenliği ve güncel yapı
          mevzuatı dikkate alınır. Çatı katında nasıl bir alan oluşturulabileceği de bu koşullara bağlıdır; ayrıntıları{" "}
          <Link href="/kentsel-donusumde-mansart-cati" className="font-medium text-gold-dark underline underline-offset-4">
            kentsel dönüşümde mansart çatı
          </Link>{" "}
          sayfamızda anlattık.
        </p>
      </>
    ),
  },
  {
    title: "Yıkım ve yeni yapının inşası",
    body: (
      <>
        <p>Gerekli resmi işlemlerin tamamlanmasının ardından yıkım ve yeni yapı uygulamasına geçilir.</p>
        <p>
          Yeni binanın taşıyıcı sistemi, betonarme ve diğer yapı elemanları, zemin koşullarına uygun mühendislik
          projeleri ve ilgili teknik standartlar doğrultusunda uygulanmalıdır.
        </p>
      </>
    ),
  },
  {
    title: "İskân ve teslim",
    body: (
      <p>
        İnşaat tamamlandıktan sonra gerekli kontroller ve resmi işlemler yürütülür. Yapının kullanım izni ve teslim
        süreçleri tamamlanarak yeni yaşam alanları maliklere sunulur.
      </p>
    ),
  },
];

const CRITERIA = [
  {
    title: "Teknik yeterlilik",
    text: "Firmanın mimari, statik, mekanik ve elektrik projelerini yönetebilecek teknik altyapısı bulunmalıdır.",
  },
  { title: "Referans projeler", text: "Firmanın daha önce tamamladığı veya devam eden projeleri incelenmelidir." },
  {
    title: "Finansal yeterlilik",
    text: "Projenin planlanan sürede tamamlanabilmesi için firmanın finansal kapasitesi değerlendirilmelidir.",
  },
  {
    title: "Sözleşme şeffaflığı",
    text: "Teslim tarihi, kullanılacak malzemeler, bağımsız bölüm paylaşımı, gecikme koşulları ve teminatlar açıkça belirtilmelidir.",
  },
  {
    title: "Yapı kalitesi",
    text: "Kullanılacak beton, donatı, yalıtım, cephe ve diğer yapı malzemelerinin teknik özellikleri tanımlanmalıdır.",
  },
  {
    title: "İletişim ve proje yönetimi",
    text: "Maliklerin proje boyunca düzenli bilgilendirilmesi ve süreçlerin şeffaf şekilde yürütülmesi önemlidir.",
  },
];

const FAQ = [
  {
    q: "Bakırköy'de kentsel dönüşüm başvurusu nereye yapılır?",
    a: "İşlemin türüne göre ilgili Bakanlık birimleri, lisanslı kuruluşlar ve Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü yetkilidir. Başvurunun niteliğine göre doğru kurumdan bilgi alınmalıdır.",
  },
  {
    q: "Binamın riskli olup olmadığını nasıl öğrenebilirim?",
    a: "6306 sayılı Kanun kapsamında yetkili lisanslı kuruluşlara riskli yapı tespiti başvurusu yapılabilir. e-Devlet üzerinden de ilgili hizmetlere ulaşılabilir.",
  },
  {
    q: "Kentsel dönüşümde devlet kira yardımı veriyor mu?",
    a: "Mevzuattaki şartları sağlayan hak sahipleri kira yardımı için başvurabilir. Başvurunun kabulü, ödeme miktarı ve süresi ilgili mevzuata ve güncel resmi kararlara bağlıdır.",
  },
  {
    q: "Bakırköy'de kentsel dönüşüm firması nasıl seçilir?",
    a: "Firmanın teknik yeterliliği, finansal kapasitesi, referansları, sözleşme koşulları, malzeme standartları ve proje yönetimi birlikte değerlendirilmelidir.",
  },
  {
    q: "Kentsel dönüşümde müteahhit ile sözleşme yaparken nelere dikkat edilmeli?",
    a: "Bağımsız bölüm paylaşımı, teslim tarihi, teknik şartname, gecikme cezaları, teminatlar, fesih koşulları ve tarafların sorumlulukları açıkça düzenlenmelidir.",
  },
  {
    q: "Kentsel dönüşüm avukatı ile çalışmak gerekli mi?",
    a: "Her işlem için zorunlu olmamakla birlikte, hak kaybı yaşanmaması ve sözleşme hükümlerinin doğru değerlendirilmesi açısından uzman bir avukattan destek alınması önerilir.",
  },
];

const ISTANBUL_FAQ = [
  {
    q: "İstanbul kentsel dönüşüm sürecine nereden başlamalıyım?",
    a: "İlk adım, binanın mevcut durumunun değerlendirilmesidir. Hacıosmanoğlu Yapı olarak yerinde inceleme ve ön değerlendirmeyi ücretsiz keşif kapsamında yapıyoruz; resmi riskli yapı tespiti ise Bakanlık tarafından lisanslandırılmış kuruluşlarca gerçekleştirilir.",
  },
  {
    q: "Hacıosmanoğlu Yapı İstanbul'un hangi bölgelerinde kentsel dönüşüm yaptı?",
    a: "1984 ile 2010 yılları arasında Bağcılar, Güneşli ve Güngören bölgelerinde projeler yürüttük. 2010'dan bu yana Bakırköy'deki kentsel dönüşüm projelerine odaklanıyoruz.",
  },
  {
    q: "Kentsel dönüşümde hangi anlaşma modellerini sunuyorsunuz?",
    a: "Kat karşılığı ve nakit anlaşma seçenekleri sunuyoruz. Binanız için hangi modelin uygun olduğunu imar durumu ve maliklerin beklentileri doğrultusunda keşif sonrasında birlikte belirliyoruz.",
  },
  {
    q: "Bakırköy kentsel dönüşüm firmaları arasında seçim yaparken neye bakmalıyım?",
    a: "Firmanın bölgede tamamladığı ve devam eden projeleri yerinde görmek; sözleşme koşullarını, teslim takvimini ve teknik şartnameyi karşılaştırmak sağlıklı bir seçim için önemlidir.",
  },
];

const DESTEK_FAQ = [
  {
    q: "İstanbul kentsel dönüşüm desteği için başvuru nereye yapılır?",
    a: "6306 sayılı Kanun kapsamındaki kira yardımı başvurusu e-Devlet üzerinden yapılabilir. Kredi faiz desteği ve muafiyetlerle ilgili güncel koşullar için Kentsel Dönüşüm Başkanlığı ve Bakanlığın İstanbul'daki resmi bilgilendirme sayfaları esas alınmalıdır.",
  },
  {
    q: "Bakırköy Belediyesi kentsel dönüşüm kira yardımı hakkında kime danışabilirim?",
    a: "Bakırköy'deki uygulama ve yönlendirme için Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü ile görüşebilirsiniz. 6306 sayılı Kanun kapsamındaki kira yardımının tutarı ve şartları ise Bakanlığın resmi kaynaklarında yayımlanır.",
  },
  {
    q: "Kira yardımı başvurusunu ne zaman kontrol etmeliyim?",
    a: "Başvuru koşulları ve süreleri güncel mevzuata bağlıdır. Tahliye ve yıkım takvimi belli olduğunda resmi sayfadaki şartları kontrol etmeniz hak kaybı yaşamamanız için önemlidir.",
  },
  {
    q: "Hacıosmanoğlu Yapı devlet desteklerini sağlıyor mu?",
    a: "Hayır. Destekleri ilgili resmi kurumlar sağlar ve başvuruları onlar sonuçlandırır. Biz, bizimle çalışan maliklerle güncel koşulları birlikte kontrol ediyor ve dönüşüm takvimini başvuru ve tahliye adımlarıyla uyumlu planlıyoruz.",
  },
];

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium text-gold-dark underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
    >
      {children}
      <ArrowUpRight size={14} className="shrink-0" />
    </a>
  );
}

function LinkList({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={l.href}>
          <ExternalLink href={l.href}>{l.label}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-black/8 pt-12">
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h2>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-inkMuted">{children}</div>
    </section>
  );
}

export default async function BakirkoyGuidePage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "tr-TR",
      mainEntityOfPage: `${siteUrl}${PATH}`,
      image: `${siteUrl}/projects/defne-apt.jpg`,
      datePublished: "2026-12-11",
      dateModified: "2026-12-23",
      author: { "@type": "Organization", name: "Hacıosmanoğlu Yapı", url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: "Hacıosmanoğlu Yapı",
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.jpeg` },
      },
      about: "Bakırköy kentsel dönüşüm",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [...ISTANBUL_FAQ, ...DESTEK_FAQ, ...FAQ].map((f) => ({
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
        { "@type": "ListItem", position: 2, name: "Bakırköy Kentsel Dönüşüm Rehberi", item: `${siteUrl}${PATH}` },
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
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Bakırköy Kentsel Dönüşüm Rehberi" }]} />

        <header className="mt-6 max-w-3xl">
          <SectionEyebrow>Rehber</SectionEyebrow>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
            Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi: Süreç, Başvuru, Devlet Destekleri ve Bakırköy Kentsel Dönüşüm Firmaları
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-inkMuted">
            <p className="font-medium text-ink">
              Bakırköy&apos;de güvenilir bir kentsel dönüşüm firması ararken bölgede bitirdiği binaları adresiyle
              gösterebilen, sözleşmesini ve inşaat takvimini yazılı olarak sunan yüklenicilere bakmanızı öneririz.
              Hacıosmanoğlu Yapı 1984&apos;ten bu yana İstanbul&apos;da, 2010&apos;dan bu yana Bakırköy&apos;de kentsel
              dönüşüm projeleri yürütüyor; ofisimiz Kartaltepe&apos;de ve binanızı ücretsiz keşifle yerinde inceliyoruz.
              Resmi işlemler içinse Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü&apos;ne, riskli yapı tespiti için
              Bakanlıkça lisanslandırılmış kuruluşlara başvurulur.
            </p>
            <p>
              Bakırköy kentsel dönüşüm süreci, İstanbul&apos;da güvenli ve modern yaşam alanları oluşturmak isteyen bina
              sahipleri için önemli bir konudur. Özellikle deprem riski, eski yapı stoku, bina güvenliği ve yenileme
              ihtiyacı nedeniyle Bakırköy&apos;de kentsel dönüşüm hakkında bilgi arayan vatandaşların sayısı giderek
              artmaktadır.
            </p>
            <p>
              Peki, Bakırköy&apos;de kentsel dönüşüm nasıl yapılır? Riskli yapı tespiti nasıl gerçekleştirilir? Devletin
              sunduğu destekler nelerdir? Kentsel dönüşüm firması seçerken nelere dikkat edilmelidir?
            </p>
            <p>
              Hacıosmanoğlu Yapı olarak hazırladığımız bu rehberde, Bakırköy ve İstanbul genelindeki kentsel dönüşüm
              sürecine ilişkin temel bilgileri, resmi kurumların kaynaklarını ve dikkat edilmesi gereken noktaları bir
              araya getirdik.
            </p>
          </div>
        </header>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="İçindekiler" className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">İçindekiler</p>
            <ol className="mt-4 space-y-2.5 border-l border-black/8 pl-4 text-sm">
              {TOC.map((item, i) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-inkMuted transition-colors hover:text-gold-dark">
                    <span className="mr-2 font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl space-y-14">
            <Section id="neden-onemli" title="Bakırköy'de kentsel dönüşüm neden önemlidir?">
              <p>
                Bakırköy, İstanbul&apos;un köklü yerleşim bölgelerinden biridir. Ataköy, Yeşilköy, Yeşilyurt, Florya,
                Şenlikköy, Zuhuratbaba, Osmaniye, Kartaltepe, Cevizlik ve Sakızağacı gibi mahallelerinde farklı
                dönemlerde inşa edilmiş çok sayıda konut ve iş yeri bulunmaktadır.
              </p>
              <p>
                Yapıların yaşı, mevcut taşıyıcı sistemleri, zemin özellikleri ve deprem performansları, bina
                güvenliğinin değerlendirilmesini önemli hale getirmektedir.
              </p>
              <p>
                Kentsel dönüşümün temel amacı yalnızca eski binaları yenilemek değil; deprem riskini azaltmak, yapı
                güvenliğini artırmak, güncel yönetmeliklere uygun yaşam alanları oluşturmak ve şehirlerin sürdürülebilir
                gelişimine katkı sağlamaktır.
              </p>
              <p>
                Bakırköy&apos;de kentsel dönüşüm planlayan bina sahiplerinin öncelikle mevcut yapı durumunu, imar
                koşullarını ve mülkiyet durumunu değerlendirmesi gerekir.
              </p>
            </Section>

            <Section id="surec" title="Bakırköy kentsel dönüşüm süreci nasıl işler?">
              <p>
                6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamında yürütülen riskli
                yapı dönüşüm süreçlerinde genel olarak aşağıdaki aşamalar izlenir.
              </p>
              <ol className="mt-8 space-y-8">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4">
                    <span className="font-display text-3xl font-bold text-gold">{i + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                      <div className="mt-3 space-y-3">{step.body}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="rounded-3xl bg-obsidian p-6 text-porcelain md:p-8">
                <p className="font-display text-xl font-bold">Binanızın riskini merak ediyor musunuz?</p>
                <p className="mt-2 text-sm text-porcelain/70">
                  9 kısa soruyla 1 dakikada ön fikir edinin. Resmi tespitin yerini tutmaz, ama nereden başlayacağınızı
                  gösterir.
                </p>
                <Button href="/binam-riskli-mi" className="mt-5">
                  Binam riskli mi? <ArrowRight size={16} />
                </Button>
              </div>
            </Section>

            <Section id="firma-secimi" title="Bakırköy kentsel dönüşüm firması seçerken nelere dikkat edilmeli?">
              <p>
                Bakırköy kentsel dönüşüm firması arayışında yalnızca teklif edilen daire sayısına veya inşaat süresine
                odaklanmak yeterli değildir. Doğru firma seçimi, projenin güvenliği ve uzun vadeli başarısı açısından
                önemlidir. Firma seçerken şu kriterler değerlendirilmelidir:
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CRITERIA.map((c, i) => (
                  <div key={c.title} className="rounded-2xl bg-canvasAlt p-5">
                    <p className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-semibold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
              <p>
                Hacıosmanoğlu Yapı, Bakırköy&apos;de kentsel dönüşüm ve yapı yenileme konusunda bilgi almak isteyen mülk
                sahiplerini projelerini değerlendirmek ve ihtiyaçlarına uygun çözüm seçeneklerini görüşmek üzere{" "}
                <Link href="/iletisim" className="font-medium text-gold-dark underline underline-offset-4">
                  iletişime
                </Link>{" "}
                davet eder. Tamamladığımız binaları{" "}
                <Link href="/projeler" className="font-medium text-gold-dark underline underline-offset-4">
                  projelerimiz
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </Section>

            <Section
              id="basvuru-teklif-fiyat"
              title="Kentsel dönüşümde kime başvurulur, teklif nasıl alınır, fiyat nasıl belirlenir?"
            >
              <h3 className="text-xl font-semibold text-ink">Bakırköy&apos;de kentsel dönüşüm için kime başvurmalıyım?</h3>
              <p>
                Başvurulacak yer, işin hangi aşamasında olduğunuza göre değişir. Binanızın riskli olup olmadığını resmi
                olarak öğrenmek için Bakanlıkça lisanslandırılmış bir kuruluşa, Bakırköy&apos;deki uygulamalar hakkında
                bilgi almak için aşağıda iletişim bilgilerini verdiğimiz{" "}
                <a href="#belediye" className="font-medium text-gold-dark underline underline-offset-4">
                  Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü
                </a>
                &apos;ne başvurursunuz. Binanın yıkılıp yeniden yapılması içinse bir yükleniciyle, yani müteahhitle
                anlaşmanız gerekir; bu aşamada keşif ve teklif için bize de ulaşabilirsiniz.
              </p>

              <h3 className="pt-2 text-xl font-semibold text-ink">Hacıosmanoğlu Yapı&apos;dan nasıl teklif alırım?</h3>
              <p>
                Telefon, WhatsApp veya e-posta ile ulaşmanız yeterli. Önce binanızı yerinde inceleyip ön değerlendirmeyi
                ücretsiz yapıyoruz. Ardından binanın imar durumu ve maliklerin beklentileri doğrultusunda kat karşılığı
                veya nakit anlaşma seçeneklerinden hangisinin uygun olduğunu birlikte belirliyoruz. Sözleşmelerimizi
                riskli yapı mevzuatına uyumlu hazırlıyor, taahhüt ettiğimiz teslim tarihine bağlı bir inşaat takvimi
                sunuyoruz.
              </p>

              <h3 className="pt-2 text-xl font-semibold text-ink">İstanbul&apos;da kentsel dönüşüm fiyatları ne kadar?</h3>
              <p>
                Herkese uyan tek bir kentsel dönüşüm fiyatı yoktur; tutar binanın büyüklüğüne, imar koşullarına ve
                seçilen anlaşma modeline göre değişir. Kat karşılığı modelde inşaat masraflarını firmamız üstlenir ve
                malikler yeni binadan önceden belirlenen oranda bağımsız bölüm alır. Nakit modelde ise inşaat bedelini
                malikler karşılar. Bu nedenle binanıza özel teklifi keşfin ardından hazırlıyoruz.
              </p>

              <h3 className="pt-2 text-xl font-semibold text-ink">
                Kentsel dönüşüm firmalarını nasıl karşılaştırırım, yorumlara nereden bakarım?
              </h3>
              <p>
                Firmaların bitirdiği binaları gezmek ve orada oturanlarla konuşmak, en güvenilir yorum kaynağıdır.
                Tekliflerin aynı ölçütlerle nasıl yan yana konacağını{" "}
                <Link
                  href="/muteahhit-secimi-ve-teklif-karsilastirma"
                  className="font-medium text-gold-dark underline underline-offset-4"
                >
                  müteahhit seçimi ve teklif karşılaştırma
                </Link>{" "}
                sayfamızda anlattık. Bizim Bakırköy&apos;deki binalarımızı{" "}
                <Link href="/projeler" className="font-medium text-gold-dark underline underline-offset-4">
                  projeler
                </Link>{" "}
                sayfasında adresleriyle görebilir, bizimle çalışanların yorumlarını{" "}
                <ExternalLink href={contact.googleProfileUrl}>Google işletme profilimizde</ExternalLink> okuyabilirsiniz.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={`tel:${contact.phoneHref}`}>
                  <Phone size={16} /> Hemen arayın: {contact.phone}
                </Button>
                <Button href={`https://wa.me/${contact.whatsappNumber}`} variant="outline">
                  <MessageCircle size={16} /> WhatsApp
                </Button>
                <Button href={`mailto:${contact.email}`} variant="outline">
                  <Mail size={16} /> E-posta
                </Button>
              </div>
            </Section>

            <Section id="istanbul-kentsel-donusum" title="İstanbul kentsel dönüşüm: bölge deneyimimiz ve çalışma şeklimiz">
              <p>
                İstanbul kentsel dönüşüm süreci her ilçede aynı yasal çerçeveye, yani 6306 sayılı Kanun&apos;a bağlıdır.
                Ancak binanın bulunduğu parselin imar koşulları, mahallenin yapı stoku ve maliklerin beklentileri her
                projeyi farklı kılar. Bu nedenle dönüşüm projesinde bölgeyi tanıyan, sahada çalışmış bir ekiple ilerlemek
                süreci kolaylaştırır.
              </p>
              <p>
                Hacıosmanoğlu Yapı, 1984 yılında İrfan Cem Hacıosmanoğlu tarafından kuruldu. 1984–2010 yılları arasında
                Bağcılar, Güneşli ve Güngören&apos;de dönüşüm projeleri yürüttük; 2010&apos;dan bu yana çalışmalarımızı
                Bakırköy&apos;de yoğunlaştırıyoruz. Bugün firmayı birinci nesilden İrfan Cem Hacıosmanoğlu ve ikinci
                nesilden Ömer Faruk Hacıosmanoğlu birlikte yürütüyor. Ofisimiz Bakırköy Kartaltepe&apos;de, İncirli
                Caddesi üzerinde yer alıyor.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-ink">Kentsel dönüşüm İstanbul genelinde nasıl ilerler?</h3>
              <p>
                Bizimle çalışan bina sahipleri için süreç ücretsiz keşifle başlar: binayı yerinde inceler, ön
                değerlendirmeyi paylaşırız. Ardından zemin etüdü ve teknik analiz yapılır; kat karşılığı veya nakit
                anlaşma seçeneklerinden binanıza uygun olanı birlikte belirleriz. Yasal izinler ve yıkımın ardından
                inşaat başlar ve bu aşamada ilerlemeyi maliklerle düzenli olarak paylaşırız. Süreç, anahtar teslimi ve
                garanti belgeleriyle tamamlanır. İnşaat süresi binanın büyüklüğüne ve ruhsat sürecine göre değiştiği
                için takvimi her projede sözleşmeyle birlikte netleştiririz.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-ink">
                Bakırköy kentsel dönüşüm firmaları arasında neden Hacıosmanoğlu Yapı?
              </h3>
              <p>
                Bakırköy&apos;de yürüttüğümüz işleri herkesin görebileceği şekilde paylaşıyoruz. Örneğin Zuhuratbaba
                Mahallesi, Yeni İncirli Yolu No:23&apos;teki Mine Apartmanı 2020 yılında tamamlanarak hak sahiplerine
                teslim edildi; Zuhuratbaba Caddesi&apos;nde dört yol köşesindeki projemizin inşaatı ise devam ediyor.
                Tamamlanan ve devam eden tüm binalarımızı{" "}
                <Link href="/projeler" className="font-medium text-gold-dark underline underline-offset-4">
                  projeler
                </Link>{" "}
                sayfasında, firmamızın hikâyesini{" "}
                <Link href="/hakkimizda" className="font-medium text-gold-dark underline underline-offset-4">
                  hakkımızda
                </Link>{" "}
                sayfasında inceleyebilirsiniz. İstanbul genelindeki dönüşüm hizmetimizin özetine ise{" "}
                <Link href="/kentsel-donusum-istanbul" className="font-medium text-gold-dark underline underline-offset-4">
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasından ulaşabilirsiniz.
              </p>
              <div className="divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
                {ISTANBUL_FAQ.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-gold transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="rounded-3xl bg-obsidian p-6 text-porcelain md:p-8">
                <p className="font-display text-xl font-bold">Binanız için ücretsiz keşif isteyin</p>
                <p className="mt-2 text-sm text-porcelain/70">
                  Telefon, WhatsApp veya e-posta ile bize ulaşın; binanızı yerinde inceleyip ön değerlendirmeyi
                  paylaşalım. {contact.address}
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button href={`tel:${contact.phoneHref}`}>
                    <Phone size={16} /> Hemen arayın: {contact.phone}
                  </Button>
                  <Button href="/iletisim" variant="outline">
                    İletişim sayfası <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </Section>

            <Section id="belediye" title="Bakırköy Kentsel Dönüşüm Müdürlüğü nerede? Nasıl iletişim kurulur?">
              <p>
                Bakırköy&apos;de kentsel dönüşüm süreçleri hakkında resmi bilgi almak, belediyenin ilgili müdürlüğünün
                görev ve yetki alanındaki işlemleri öğrenmek için Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü ile
                iletişime geçilebilir.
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
                    <ExternalLink href="https://www.bakirkoy.bel.tr/tr/mudurluk/kentsel-donusum-mudurlugu/iletisim">
                      Resmi web sitesi
                    </ExternalLink>
                  </li>
                </ul>
              </div>
              <p>
                Kentsel dönüşüm, kira yardımı ve riskli yapı süreçleri hakkında bilgi almak için ilgili müdürlükle
                görüşebilirsiniz.
              </p>
            </Section>

            <Section id="ibb" title="İstanbul kentsel dönüşüm sürecinde İBB'nin rolü">
              <p>
                İstanbul Büyükşehir Belediyesi bünyesinde hizmet veren Kentsel Dönüşüm Masası, vatandaşların kentsel
                dönüşüm süreçleri hakkında bilgi edinmesine ve ilgili konularda teknik, hukuki ve sosyal destek
                mekanizmalarına ulaşmasına yardımcı olmaktadır. İBB Kentsel Dönüşüm Masası üzerinden şu konularda destek
                alınabilir:
              </p>
              <Bullets
                items={[
                  "Kentsel dönüşüm süreçleri hakkında bilgi",
                  "Teknik ve hukuki konularda yönlendirme",
                  "Uzlaşma süreçleri hakkında bilgilendirme",
                  "İlgili kurumlara yönelik koordinasyon",
                ]}
              />
              <p>
                Resmi kaynak:{" "}
                <ExternalLink href="https://kentseldonusum.ibb.istanbul/">İBB Kentsel Dönüşüm</ExternalLink>
              </p>
            </Section>

            <Section id="devlet-destekleri" title="Kentsel dönüşümde devlet destekleri nelerdir?">
              <p>
                6306 sayılı Kanun kapsamında, gerekli şartları sağlayan hak sahipleri için çeşitli destek mekanizmaları
                bulunmaktadır. Bunlar arasında ilgili mevzuat ve başvuru koşullarına bağlı olarak şunlar yer alabilir:
              </p>
              <Bullets
                items={[
                  "Kira yardımı",
                  "Kredi faiz desteği",
                  "Harç, vergi ve ücret muafiyetleri",
                  "Dönüşüm projelerine yönelik diğer finansal destekler",
                ]}
              />
              <p>
                Desteklerin kapsamı, tutarı, başvuru süresi ve uygunluk koşulları güncel mevzuata göre
                değişebileceğinden başvuru öncesinde resmi kaynaklardan bilgi alınmalıdır.
              </p>
              <p className="font-semibold text-ink">Resmi başvuru ve bilgilendirme bağlantıları:</p>
              <LinkList
                links={[
                  { href: "https://www.kdb.gov.tr/", label: "Kentsel Dönüşüm Başkanlığı" },
                  {
                    href: "https://www.turkiye.gov.tr/csb-kentsel-donusum-kira-yardimi-basvurusu-4621",
                    label: "6306 Sayılı Kanun Kapsamında Kira Yardımı Başvurusu – e-Devlet",
                  },
                  {
                    href: "https://istanbulakdm.csb.gov.tr/kira-yardimi-104466",
                    label: "İstanbul Kentsel Dönüşüm Kira Yardımı Bilgilendirmesi",
                  },
                  { href: "https://www.mevzuat.gov.tr/", label: "6306 Sayılı Kanun ve Uygulama Yönetmeliği" },
                ]}
              />
            </Section>

            <Section id="istanbul-kentsel-donusum-destegi" title="İstanbul kentsel dönüşüm desteği: kimler, nasıl yararlanır?">
              <p>
                İstanbul kentsel dönüşüm desteği, riskli yapı olarak tespit edilen binalarda yaşayan malikler ve
                kiracılar için 6306 sayılı Kanun kapsamında tanımlanmış resmi destekleri ifade eder. Kira yardımı, kredi
                faiz desteği ile harç ve vergi muafiyetleri bunların başında gelir. Bu desteklerden yararlanabilmek için
                önce binanın lisanslı bir kuruluş tarafından riskli yapı olarak tespit edilmesi gerekir; ardından her
                destek kendi başvuru şartlarına göre değerlendirilir.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-ink">Destek sürecinde izlenen adımlar</h3>
              <Bullets
                items={[
                  "Binanın lisanslı kuruluş aracılığıyla riskli yapı tespitinin yaptırılması",
                  "Tahliye takvimi netleştiğinde kira yardımı başvurusunun e-Devlet üzerinden yapılması",
                  "Kredi faiz desteği ve muafiyetler için güncel şartların resmi kaynaklardan kontrol edilmesi",
                  "Yüklenici sözleşmesinde inşaat süresi ve teslim koşullarının açıkça yazılması",
                ]}
              />
              <h3 className="pt-2 text-xl font-semibold text-ink">Bakırköy Belediyesi kentsel dönüşüm kira yardımı</h3>
              <p>
                Bakırköy&apos;de oturan malikler, kira yardımı için belediyeye mi başvurmaları gerektiğini sıkça soruyor.
                6306 sayılı Kanun kapsamındaki kira yardımının tutarı, süresi ve şartları Bakanlık tarafından belirlenir
                ve başvuru e-Devlet üzerinden yapılabilir. Bakırköy&apos;deki uygulamaya dair yönlendirme almak için ise
                yukarıda iletişim bilgilerini paylaştığımız Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü ile
                görüşebilirsiniz. Güncel tutarın hangi resmi kaynaktan öğrenileceğini{" "}
                <Link
                  href="/istanbul-kentsel-donusum-kira-yardimi-ne-kadar"
                  className="font-medium text-gold-dark underline underline-offset-4"
                >
                  İstanbul kentsel dönüşüm kira yardımı ne kadar
                </Link>{" "}
                yazımızda ayrıca anlattık.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-ink">Bu süreçte Hacıosmanoğlu Yapı ne yapar?</h3>
              <p>
                Destekleri resmi kurumlar sağlar; biz bu başvuruları sonuçlandırmıyoruz. 1984&apos;ten bu yana
                İstanbul&apos;da, 2010&apos;dan bu yana ise Bakırköy&apos;de dönüşüm projeleri yürüten bir firma olarak
                rolümüz, binanızın teknik sürecini destek başvurularıyla uyumlu ilerletmektir. Ücretsiz keşifle binayı
                yerinde inceliyor, kat karşılığı veya nakit anlaşma seçeneklerini birlikte değerlendiriyor; tahliye,
                yıkım ve inşaat takvimini maliklerle paylaşıyoruz. Böylece kira yardımı gibi başvuruların zamanlamasını
                takvimle birlikte planlayabilirsiniz. Tamamladığımız binaları{" "}
                <Link href="/projeler" className="font-medium text-gold-dark underline underline-offset-4">
                  projeler
                </Link>{" "}
                sayfasında görebilir, binanız için{" "}
                <Link href="/iletisim" className="font-medium text-gold-dark underline underline-offset-4">
                  iletişim
                </Link>{" "}
                sayfasından ya da telefonla bize ulaşabilirsiniz.
              </p>
              <div className="divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
                {DESTEK_FAQ.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-gold transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={`tel:${contact.phoneHref}`}>
                  <Phone size={16} /> Hemen arayın: {contact.phone}
                </Button>
                <Button href="/iletisim" variant="outline">
                  İletişim sayfası <ArrowRight size={16} />
                </Button>
              </div>
            </Section>

            <Section id="hukuki-surec" title="Kentsel dönüşüm avukatı Bakırköy: hukuki süreçte nelere dikkat edilmeli?">
              <p>
                Kentsel dönüşüm yalnızca teknik ve inşaat süreçlerinden oluşmaz. Aynı zamanda mülkiyet hakları, arsa
                payları, kat malikleri arasındaki anlaşmalar ve yüklenici sözleşmeleri gibi hukuki konuları da içerir.
                Bakırköy&apos;de kentsel dönüşüm avukatı arayan mülk sahiplerinin özellikle şu konularda hukuki
                değerlendirme alması faydalıdır:
              </p>
              <Bullets
                items={[
                  "Kat malikleri arasındaki karar ve uzlaşma süreçleri",
                  "Arsa payı ve bağımsız bölüm paylaşımı",
                  "Müteahhit ile yapılacak sözleşmeler",
                  "İnşaatın gecikmesi veya tamamlanmaması durumunda uygulanacak hükümler",
                  "Teminat ve cezai şartlar",
                  "Riskli yapı tespitine itiraz süreçleri",
                ]}
              />
              <p>
                Hukuki süreçlerin kişiye ve taşınmaza göre değişebileceği unutulmamalıdır. Bu nedenle sözleşmelerin
                imzalanmadan önce uzman bir avukat tarafından incelenmesi önem taşır.
              </p>
            </Section>

            <Section id="sss" title="İstanbul kentsel dönüşüm hakkında sıkça sorulan sorular">
              <div className="divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
                {FAQ.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-gold transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </Section>

            <section className="rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Bakırköy&apos;de kentsel dönüşüm için Hacıosmanoğlu Yapı ile iletişime geçin
              </h2>
              <p className="mt-4 max-w-2xl text-porcelain/75">
                Binanızın yenilenmesini düşünüyor, Bakırköy&apos;de kentsel dönüşüm seçeneklerini değerlendiriyor veya
                yeni bir yapı projesi için bilgi almak istiyorsanız Hacıosmanoğlu Yapı ile iletişime geçebilirsiniz.
                Projenizin mevcut durumunu, ihtiyaçlarınızı ve beklentilerinizi birlikte değerlendirelim.
              </p>
              <p className="mt-4 font-semibold text-gold">
                Hacıosmanoğlu Yapı – Güvenli ve modern yaşam alanları için doğru başlangıç.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/iletisim">
                  İletişim Sayfasına Git <ArrowRight size={16} />
                </Button>
                <Button href="/projeler" variant="outline">
                  Proje ve Referanslarımızı İnceleyin
                </Button>
              </div>
            </section>

            <p className="text-xs leading-relaxed text-inkMuted/80">
              Bu rehber genel bilgilendirme amaçlıdır ve hukuki ya da teknik danışmanlık yerine geçmez. Mevzuat, destek
              tutarları ve başvuru koşulları değişebilir; güncel bilgi için ilgili resmi kurumlara başvurunuz.
            </p>
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
}
