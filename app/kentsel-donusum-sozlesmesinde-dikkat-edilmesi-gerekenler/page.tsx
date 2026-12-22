import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-sozlesmesinde-dikkat-edilmesi-gerekenler";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Kentsel Dönüşüm Sözleşmesinde Dikkat Edilmesi Gerekenler";
const DESCRIPTION =
  "Kentsel dönüşüm sözleşmesi imzalamadan önce paylaşım, teslim süresi, teminat, tapu devri ve masraflar gibi hangi başlıkları kontrol etmelisiniz?";

export const metadata: Metadata = {
  title: { absolute: "Kentsel Dönüşüm Sözleşmesinde Dikkat Edilmesi Gerekenler | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm Sözleşmesinde Dikkat Edilmesi Gerekenler | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Sözleşmeyi imzalamadan önce ne kadar süre incelemeliyim?",
    a: "Acele etmemenizi öneririz. Taslağı eve götürüp diğer maliklerle birlikte okumanız ve kendi seçeceğiniz bir avukata inceletmeniz en sağlıklısıdır. Biz maliklerin sözleşmeyi incelemek için zaman istemesini olağan karşılıyoruz.",
  },
  {
    q: "Kat karşılığı ve nakit anlaşmada sözleşme farklı mı olur?",
    a: "Evet. Kat karşılığında inşaat giderlerini firmamız üstlenir ve malikler yeni binada önceden belirlenen bağımsız bölümleri alır; bu yüzden paylaşım listesi ve tapu devri öne çıkar. Nakit modelde inşaat bedelini malikler karşıladığı için ödeme planı ve hangi işin hangi bedele dahil olduğu daha önemli hale gelir.",
  },
  {
    q: "Sözleşmedeki maddeleri birlikte gözden geçirebilir miyiz?",
    a: "Elbette. Sözleşmelerimizi şeffaf şekilde hazırlıyor, maddeleri maliklerle birlikte tek tek konuşuyoruz. Anlaşılmayan bir ifade kalmadan imza aşamasına geçmemeyi tercih ediyoruz.",
  },
  {
    q: "Hacıosmanoğlu Yapı hukuki danışmanlık veriyor mu?",
    a: "Hayır. Biz kentsel dönüşüm projeleri yürüten bir yapı firmasıyız; bu sayfadaki bilgiler genel yol göstericidir ve hukuki görüş yerine geçmez. Binanıza özgü hukuki değerlendirme için bir avukata danışmanızı öneririz.",
  },
];

export default async function KentselDonusumSozlesmesiPage() {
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
            <SectionEyebrow>Sözleşme</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Kentsel Dönüşüm Sözleşmesinde Dikkat Edilmesi Gerekenler
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşüm sözleşmesinde dikkat edilmesi gerekenler, binasını yenilemeye karar veren her malikin
              imzadan önce bilmesi gereken konulardır. Yeni binada hangi daireyi alacağınız, ne zaman taşınacağınız ve
              bir aksilik olursa nasıl korunacağınız büyük ölçüde bu belgeye yazılanlara bağlıdır. Bu sayfada, Bakırköy
              ve İstanbul&apos;da dönüşüm projeleri yürüten bir yapı firması olarak maliklere imzadan önce sorduğumuz ve
              sormalarını önerdiğimiz başlıkları topladık.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Kentsel dönüşüm sözleşmesi nedir ve kimler için önemlidir?
              </h2>
              <p>
                Bu sözleşme, binadaki malikler ile işi üstlenecek yüklenici firma arasında yapılır ve yıkımdan anahtar
                teslimine kadar tarafların hak ve yükümlülüklerini belirler. Kat malikleri, mirasçılar ve birden fazla
                bağımsız bölümü olan yatırımcılar için ortak güvencedir. İki temel model vardır: kat karşılığı modelde
                inşaat giderlerini firma üstlenir ve malikler yeni binadan önceden belirlenen bağımsız bölümleri alır;
                nakit modelde ise inşaat bedelini malikler karşılar. Hangi modeli seçerseniz seçin, sözleşmenin açık ve
                ölçülebilir olması gerekir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İmzadan önce kontrol edilecek başlıca konular
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong className="text-ink">Paylaşım:</strong> Her malike verilecek bağımsız bölümün kat, cephe,
                  metrekare ve numara bilgisiyle listelenmesi
                </li>
                <li>
                  <strong className="text-ink">Takvim:</strong> Başlangıç ve teslim tarihinin ölçülebilir biçimde
                  yazılması ve gecikme halinde ödenecek bedel
                </li>
                <li>
                  <strong className="text-ink">Teminat:</strong> İşin tamamlanmaması riskine karşı somut bir güvence
                </li>
                <li>
                  <strong className="text-ink">Tapu devri:</strong> Payların yükleniciye inşaatın ilerlemesine göre
                  kademeli devredilmesi
                </li>
                <li>
                  <strong className="text-ink">Malzeme:</strong> Kullanılacak malzemelerin genel ifadeler yerine marka ve
                  model seviyesinde tanımlandığı bir teknik şartname
                </li>
                <li>
                  <strong className="text-ink">Masraflar ve kira desteği:</strong> Ruhsat, proje, iskân gibi
                  giderlerin kimde olduğu ve inşaat süresince kira desteği verilip verilmeyeceği
                </li>
              </ul>
              <p>
                Bu başlıkların her birini ayrıntılı anlattığımız{" "}
                <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                  kat karşılığı sözleşmesinde dikkat edilecek 10 madde
                </Link>{" "}
                yazımızı da okumanızı öneririz. İlgili yasal düzenlemeye (6306 sayılı Kanun ve uygulama yönetmeliği){" "}
                <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  mevzuat.gov.tr
                </a>{" "}
                üzerinden ulaşabilirsiniz. Binanıza özgü değerlendirme için bir avukattan görüş almanız en doğrusudur;
                görüşmeye nasıl hazırlanacağınızı{" "}
                <Link href="/kentsel-donusum-avukati-bakirkoy" className={linkClass}>
                  Kentsel Dönüşüm Avukatı Bakırköy
                </Link>{" "}
                sayfamızda anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç adım adım</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>Ücretsiz keşif: Binanızı yerinde inceliyor, sorularınızı dinliyoruz.</li>
                <li>Zemin etüdü ve ön değerlendirme</li>
                <li>Kat karşılığı veya nakit anlaşma seçeneğinin belirlenmesi ve sözleşme taslağının paylaşılması</li>
                <li>Maddelerin maliklerle birlikte gözden geçirilmesi ve imza</li>
                <li>Ruhsat ve yıkım</li>
                <li>İnşaat ve anahtar teslimi</li>
              </ol>
              <p>
                Sözleşme aşaması, başvurudan teslime uzanan sürecin yalnızca bir halkasıdır. Diğer adımları{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz. Toplam süre binanın büyüklüğüne, maliklerin anlaşmasına ve ruhsat işlemlerine
                bağlı olduğundan net takvimi keşiften sonra çıkarıyor ve sözleşmeye yazıyoruz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Hizmet bölgesi</h2>
              <p>
                2010&apos;dan bu yana işlerimizi Bakırköy&apos;de yoğunlaştırıyoruz; daha önce Bağcılar, Güneşli ve
                Güngören&apos;de çalıştık. Ofisimiz Kartaltepe&apos;de, İncirli Caddesi üzerinde. Ofis ve görüşme
                hakkında bilgi için{" "}
                <Link href="/bakirkoy-kentsel-donusum-ofisi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Ofisi
                </Link>
                , resmi başvurular için{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>
                , İstanbul genelindeki çalışmalarımız için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfalarına göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Neden Hacıosmanoğlu Yapı?</h2>
              <p>
                1984&apos;te İrfan Cem Hacıosmanoğlu tarafından kurulan firmamız bugün ikinci nesilde Ömer Faruk
                Hacıosmanoğlu ile birlikte çalışıyor. Sözleşmelerimizi şeffaf hazırlıyor, imzadan önce her maddeyi
                maliklerle birlikte konuşuyoruz. İnşaat süresince ilerleme durumunu ve şantiye fotoğraflarını düzenli
                olarak paylaşıyoruz; böylece sözleşmede yazanların sahada nasıl karşılık bulduğunu kendiniz takip
                edebiliyorsunuz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Tamamlanan işlerden örnekler</h2>
              <p>
                Bakırköy&apos;de Yeni İncirli Yolu No:23&apos;teki Mine Apartmanı&apos;nı 2020&apos;de; İncirli Caddesi
                No:16&apos;daki Defne Apartmanı&apos;nı ve Zümrütbahçe Sokak No:11&apos;deki Mine Apartmanı&apos;nı
                2023&apos;te hak sahiplerine teslim ettik. Tamamlanan ve devam eden binalarımızın tamamını{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında görebilirsiniz.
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
              Sözleşme öncesi ücretsiz keşif
            </h2>
            <p className="mt-4 text-porcelain/75">
              Sözleşme taslağını konuşmadan önce binanızı yerinde görelim ve size uygun anlaşma modelini birlikte
              belirleyelim. Hemen arayın ya da WhatsApp&apos;tan yazın.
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
