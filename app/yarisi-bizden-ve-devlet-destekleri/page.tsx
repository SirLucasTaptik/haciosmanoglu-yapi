import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/yarisi-bizden-ve-devlet-destekleri";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Yarısı Bizden ve Devlet Destekleri";
const DESCRIPTION =
  "Yarısı Bizden ve devlet destekleri: kentsel dönüşümde hangi destek türleri var, kimleri ilgilendirir, güncel şartlar hangi resmi kaynakta yer alır?";

export const metadata: Metadata = {
  title: { absolute: "Yarısı Bizden ve Devlet Destekleri | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Yarısı Bizden ve Devlet Destekleri | HACIOSMANOĞLU YAPI",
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
    q: "Yarısı Bizden ile diğer devlet destekleri aynı şey mi?",
    a: "Hayır. Yarısı Bizden, İstanbul'daki riskli yapılar için duyurulmuş belirli bir destek modelinin adıdır. Kira yardımı, kredi ve faiz desteği ya da bazı harç ve vergi istisnaları ise 6306 sayılı Kanun çerçevesinde ayrıca düzenlenen konulardır. Hangi desteğin birlikte kullanılabileceği resmi şartlara bağlıdır.",
  },
  {
    q: "Devlet desteklerinin güncel tutarlarını sitenizde neden yazmıyorsunuz?",
    a: "Tutarlar, oranlar ve başvuru tarihleri resmi kurumlarca belirlenir ve zamanla değişebilir. Eski bir rakamın bütçe planınızı yanıltmaması için rakam vermiyor, güncel bilgiyi Kentsel Dönüşüm Başkanlığı, Bakanlık ve e-Devlet üzerinden kontrol etmenizi öneriyoruz.",
  },
  {
    q: "Hacıosmanoğlu Yapı devlet desteği başvurumu onaylayabilir mi?",
    a: "Hayır. Biz bir kamu kurumu değiliz; destek vermiyor ve başvuruları sonuçlandırmıyoruz. Bakırköy'de kentsel dönüşüm projeleri yürüten özel bir yapı firması olarak, bizimle çalışan maliklerle resmi koşulları birlikte gözden geçirip dönüşüm takvimini buna göre planlıyoruz.",
  },
  {
    q: "Desteklerden yararlanmak için ilk adım nedir?",
    a: "Desteklerin büyük kısmı riskli yapı tespiti yapılmış binalarla ilgilidir. Bu yüzden ilk adım, binanızın Bakanlık tarafından lisanslandırılmış bir kuruluşça incelenmesidir. Ön fikir için sitemizdeki \"Binam riskli mi?\" testini kullanabilir, ücretsiz keşif için bizi arayabilirsiniz.",
  },
];

export default async function YarisiBizdenVeDevletDestekleriPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "tr-TR",
      mainEntityOfPage: `${siteUrl}${PATH}`,
      author: { "@type": "Organization", name: contact.companyName, url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: contact.companyName,
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/logo.jpeg` },
      },
    },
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
            <SectionEyebrow>Rehber</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Yarısı Bizden ve Devlet Destekleri
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Yarısı Bizden ve devlet destekleri, binası dönüşüme girecek maliklerin bütçe planı yaparken ilk baktığı
              konulardır. Ancak bu başlık altında birbirinden farklı destekler bir arada konuşulur ve kolayca karışır.
              Bu rehberde destek türlerini ayrı ayrı tanıtıyor, kimleri ilgilendirdiğini ve güncel şartları hangi resmi
              kaynaktan öğrenebileceğinizi anlatıyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir; devlet desteklerini vermez ve başvuruları
              sonuçlandırmaz. Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel bir yapı firmasıyız.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kısa cevap</h2>
              <p>
                Kentsel dönüşümde tek bir &quot;devlet desteği&quot; yoktur. Yarısı Bizden, İstanbul&apos;daki riskli
                yapılar için duyurulmuş belirli bir destek modelidir. Bunun yanında 6306 sayılı Afet Riski Altındaki
                Alanların Dönüştürülmesi Hakkında Kanun çerçevesinde kira yardımı, kredi ve faiz desteği ile bazı harç
                ve vergi istisnaları gibi konular ayrıca düzenlenir. Her birinin tutarı, şartı ve başvuru yolu
                farklıdır ve resmi kurumlar tarafından güncellenebilir. Bu yüzden sitemizde rakam vermiyoruz; güncel
                bilgiyi her zaman resmi kaynaktan teyit etmenizi öneriyoruz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Destek türlerine kısa bakış</h2>
              <ul className="list-disc space-y-3 pl-6">
                <li>
                  <strong className="text-ink">Yarısı Bizden:</strong> Dönüşüm maliyetinin önemli bir kısmının devlet
                  desteğiyle karşılanması fikrine dayanan modeldir. Modelin İstanbul&apos;daki karşılığını{" "}
                  <Link href="/kentsel-donusum-istanbul-yarisi-bizden" className={linkClass}>
                    Kentsel Dönüşüm İstanbul Yarısı Bizden
                  </Link>{" "}
                  sayfamızda ayrıntılı anlattık.
                </li>
                <li>
                  <strong className="text-ink">Kira yardımı:</strong> Riskli yapıdan tahliye edilen malik ve
                  kiracılara, şartları sağlamaları hâlinde Bakanlık tarafından yapılan yardımdır. Tutarın nasıl
                  belirlendiğini{" "}
                  <Link href="/istanbul-kentsel-donusum-kira-yardimi-ne-kadar" className={linkClass}>
                    İstanbul Kentsel Dönüşüm Kira Yardımı Ne Kadar?
                  </Link>{" "}
                  yazımızda ele aldık.
                </li>
                <li>
                  <strong className="text-ink">Kredi ve faiz desteği:</strong> Yeni yapının finansmanı için banka
                  kredilerine sağlanan destekler bu gruptadır. Oranlar ve şartlar dönemsel olarak açıklanır.
                </li>
                <li>
                  <strong className="text-ink">Harç ve vergi istisnaları:</strong> Kanun kapsamındaki dönüşüm
                  işlemlerinde bazı harç ve vergilerden muafiyet öngörülmüştür. Hangi işlemin kapsama girdiği mevzuatta
                  ve ilgili kurumların duyurularında yer alır.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Kimleri ilgilendirir?</h2>
              <p>
                Bu desteklerin büyük çoğunluğu, riskli yapı olarak tespit edilmiş binaların malikleri ve bu binalarda
                oturan kiracılarla ilgilidir. Binanızın durumundan emin değilseniz önce{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testimizle bir ön fikir edinebilirsiniz. Resmi sonuç ise yalnızca lisanslı kuruluşların yaptığı riskli
                yapı tespitiyle ortaya çıkar. Kimin hangi destekten yararlanacağına resmi değerlendirme karar verir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Adım adım süreç</h2>
              <p>
                Destek başvuruları, binanın dönüşüm sürecinin içinde doğru zamanda yapılmalıdır. Bizimle çalışan
                maliklerle süreci genel olarak şu sırayla ilerletiyoruz:
              </p>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Ücretsiz keşif ile binanın yerinde incelenmesi</li>
                <li>Lisanslı kuruluş tarafından riskli yapı tespitinin yapılması</li>
                <li>Kat maliklerinin dönüşüm kararını alması</li>
                <li>Kat karşılığı veya nakit anlaşma seçeneklerinin konuşulması ve sözleşme</li>
                <li>Hangi devlet desteklerine başvurulabileceğinin resmi kaynaklardan birlikte kontrol edilmesi</li>
                <li>Tahliye, yıkım, ruhsat ve ardından inşaat ile anahtar teslimi</li>
              </ol>
              <p>
                Kat maliklerinin karar alırken hangi çoğunluğa ihtiyaç duyduğunu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda, tüm aşamaların ayrıntısını ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Gerekli belgeler ve resmi kaynaklar
              </h2>
              <p>
                Her desteğin istediği belgeler farklıdır ve güncel liste resmi sayfalarda yayımlanır. Hazırlık
                aşamasında tapu bilgilerinizi, binanın açık adresini ve riskli yapı tespitine ait bilgileri bir arada
                tutmanız başvurularınızı kolaylaştırır. Güncel tutar, oran ve şartlar için şu kaynakları takip
                edebilirsiniz:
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
              <p>
                Bakırköy&apos;deki binalar için yerel kurumun iletişim bilgilerini{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>{" "}
                sayfamızda derledik.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sık yapılan hatalar</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Farklı destekleri tek bir paket sanmak. Yarısı Bizden, kira yardımı ve kredi desteği ayrı konulardır;
                  her birinin şartını ayrı kontrol edin.
                </li>
                <li>Sosyal medyada ya da eski haberlerde görülen bir tutarı kesin kabul edip bütçeyi buna göre yapmak.</li>
                <li>
                  Devlet desteğiyle yüklenicinin sözleşmede vereceği taahhütleri karıştırmak. Yüklenicinin üstlendiği her
                  yükümlülük sözleşmeye açıkça yazılmalıdır. Bu konuda{" "}
                  <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                    kat karşılığı sözleşmesinde dikkat edilecek 10 madde
                  </Link>{" "}
                  yazımız yol gösterebilir.
                </li>
                <li>Başvuru tarihlerini dönüşüm takvimiyle birlikte planlamamak ve süreyi kaçırmak.</li>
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

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Profesyonel destek almak</h2>
              <p>
                1984&apos;ten bu yana inşaat yapan, 2010&apos;dan bu yana işlerini Bakırköy&apos;de yoğunlaştıran bir
                aile firmasıyız. Devlet desteklerini biz vermiyoruz; ancak dönüşüm sürecini bu desteklerin
                şartlarıyla uyumlu planlamak, maliklerin en çok zorlandığı konulardan biri. Ücretsiz keşifte binanızı
                yerinde inceliyor, anlaşma seçeneklerini anlatıyor ve takviminizi birlikte çıkarıyoruz. Teslim
                ettiğimiz ve devam eden binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  Projeler
                </Link>{" "}
                sayfasında, İstanbul genelindeki yaklaşımımızı ise{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Binanız için ücretsiz keşif</h2>
            <p className="mt-4 text-porcelain/75">
              Dönüşüm takviminizi devlet desteklerinin şartlarıyla birlikte planlamak için önce binanızı yerinde
              inceleyelim. Hemen arayın veya WhatsApp&apos;tan yazın; keşif randevunuzu birlikte belirleyelim.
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
