import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/muteahhit-secimi-ve-teklif-karsilastirma";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Müteahhit Seçimi ve Teklif Karşılaştırma";
const DESCRIPTION =
  "Kentsel dönüşümde müteahhit seçimi ve teklif karşılaştırma: teklifleri hangi ölçütlerle kıyaslamalı, kat karşılığı ile nakit anlaşma nasıl ayrılır?";

export const metadata: Metadata = {
  title: { absolute: "Müteahhit Seçimi ve Teklif Karşılaştırma | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Müteahhit Seçimi ve Teklif Karşılaştırma | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const CRITERIA = [
  {
    title: "Sahada görülebilen işler",
    text: "Firmanın bitirdiği ve hâlâ süren binaları adresiyle gösterebilmesi gerekir. Mümkünse bu binaları gezin, orada oturan malik ve kiracılarla konuşun.",
  },
  {
    title: "Paylaşımın netliği",
    text: "Kat karşılığı tekliflerde hangi malike hangi dairenin düşeceği kat, cephe ve metrekareyle yazılmış olmalı. Yalnızca toplam daire sayısı vermek karşılaştırmaya yetmez.",
  },
  {
    title: "Teknik şartname",
    text: "Beton sınıfı, donatı, yalıtım, doğrama ve iç mekân malzemeleri marka ya da standart düzeyinde tanımlanmalı. Şartnamesi olmayan iki teklif aynı binayı anlatmıyor olabilir.",
  },
  {
    title: "Takvim ve gecikme koşulları",
    text: "Teslim süresinin neye bağlı olduğu, gecikme olursa malike ne ödeneceği ve inşaat süresince kira desteği verilip verilmeyeceği yazılı olmalı.",
  },
  {
    title: "Güvenceler",
    text: "Teminat, tapu devrinin inşaatın ilerleyişine göre kademeli yapılması ve fesih koşulları, en cazip görünen teklifi bile güvenilir kılan maddelerdir.",
  },
  {
    title: "İletişim biçimi",
    text: "Sorularınıza kimin, ne kadar sürede yanıt vereceği ve inşaat boyunca nasıl bilgilendirileceğiniz baştan konuşulmalı.",
  },
];

const FAQ = [
  {
    q: "Kaç müteahhitten teklif almak mantıklı?",
    a: "Kesin bir sayı yok; önemli olan teklifleri aynı koşullar üzerinden karşılaştırabilmektir. Her firmaya aynı bilgileri verin ve tekliflerin yazılı, teknik şartnameli ve paylaşım listeli olmasını isteyin.",
  },
  {
    q: "En çok daire veren teklif her zaman en iyisi midir?",
    a: "Hayır. Daire sayısı tek başına bir şey söylemez. Dairelerin konumu ve metrekaresi, kullanılacak malzemeler, teslim takvimi, gecikme koşulları ve teminatlar birlikte değerlendirildiğinde daha az daire öneren bir teklif daha güvenli olabilir.",
  },
  {
    q: "Kat karşılığı mı, nakit anlaşma mı daha uygun?",
    a: "Binanın imar durumuna ve maliklerin beklentilerine bağlıdır. Hacıosmanoğlu Yapı olarak iki modeli de sunuyoruz ve hangisinin binanıza uygun olduğunu ücretsiz keşfin ardından sizinle birlikte belirliyoruz.",
  },
  {
    q: "Teklifi imzalamadan önce avukata göstermeli miyim?",
    a: "Öneririz. Sözleşme maliklerin en önemli güvencesidir. Bizimle çalışan maliklerin sözleşme taslağını kendi avukatlarına inceletmesini sürecin olağan bir parçası olarak görüyoruz.",
  },
];

export default async function MuteahhitSecimiVeTeklifKarsilastirmaPage() {
  const contact = await getContactInfo();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: TITLE,
      description: DESCRIPTION,
      serviceType: "Kentsel dönüşüm",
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
            <SectionEyebrow>Kentsel Dönüşüm</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Müteahhit Seçimi ve Teklif Karşılaştırma
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Kentsel dönüşüme karar veren bir binada en zor adımlardan biri müteahhit seçimi ve teklif karşılaştırma
              aşamasıdır. Masaya gelen teklifler farklı biçimlerde hazırlandığı için ilk bakışta hangisinin daha avantajlı
              olduğunu görmek kolay değildir. Bu sayfada teklifleri aynı ölçütlerle nasıl yan yana koyabileceğinizi,
              anlaşma modelleri arasındaki farkları ve karar verirken nelere dikkat etmeniz gerektiğini anlatıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Karşılaştırma ölçütleri</h2>
              <p>
                İki teklifi adil biçimde kıyaslamanın ilk şartı, ikisinin de aynı soruları yanıtlamasıdır. Firmalardan
                teklifi yazılı istemek ve aşağıdaki başlıkların her birinin teklifte karşılığını aramak, sonradan
                yaşanabilecek anlaşmazlıkların önemli bir kısmını baştan önler.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CRITERIA.map((c, i) => (
                  <div key={c.title} className="rounded-2xl bg-white p-5 shadow-sm">
                    <p className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-semibold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
              <p>
                Sözleşmeye girmesi gereken maddeleri tek tek görmek isterseniz{" "}
                <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                  kat karşılığı sözleşmesinde dikkat edilecek 10 madde
                </Link>{" "}
                yazımıza göz atabilirsiniz. Malzeme ve işçilik tarafında nelere baktığımızı ise{" "}
                <Link href="/yapi-kalitemiz" className={linkClass}>
                  Yapı Kalitemiz
                </Link>{" "}
                sayfasında anlattık.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Seçenekler ve farkları</h2>
              <p>
                Teklifler çoğunlukla iki anlaşma modelinden birine dayanır. Karşılaştırma yaparken önce elinizdeki
                tekliflerin aynı modelde olup olmadığına bakın; farklı modellerdeki teklifleri doğrudan kıyaslamak
                yanıltıcı olabilir.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-ink">Kat karşılığı anlaşma</h3>
              <p>
                Bu modelde inşaatın masrafını yüklenici firma üstlenir; malikler ise yeni binada önceden belirlenen
                bağımsız bölümleri alır. Teklifler arasındaki asıl fark paylaşım oranında, dairelerin konumunda ve
                sözleşmedeki güvencelerde ortaya çıkar. Arsa paylarının devrinin inşaatın ilerleyişine bağlanması bu
                modelde özellikle önemlidir.
              </p>
              <h3 className="pt-2 text-xl font-semibold text-ink">Nakit anlaşma</h3>
              <p>
                Bu modelde inşaat bedeli malikler tarafından karşılanır ve ödemeler sözleşmede belirlenen takvime göre
                yapılır. Teklifleri karşılaştırırken toplam bedelin hangi işleri kapsadığını, ödeme aşamalarını ve
                teknik şartnameyi yan yana koymak gerekir. Bedeli düşük görünen bir teklif, şartnamesi daha zayıf
                olduğu için ucuz olabilir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Hangi durumda hangisi?</h2>
              <p>
                Hangi modelin uygun olduğunu belirleyen başlıca etkenler binanın bulunduğu parselin imar durumu ve
                maliklerin beklentileridir. Yeni binada ek daire çıkma imkânı, maliklerin inşaat bedelini karşılama
                isteği ve kat malikleri arasındaki uzlaşma, kararı doğrudan etkiler. Kat malikleri arasında hangi
                çoğunluğun yeterli olduğunu{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızda açıkladık.
              </p>
              <p>
                Hacıosmanoğlu Yapı olarak kat karşılığı ve nakit anlaşma seçeneklerinin ikisini de sunuyoruz. Hangisinin
                binanıza uygun olduğunu ücretsiz keşifte binayı yerinde inceledikten sonra maliklerle birlikte
                belirliyoruz. Sözleşmelerimizi şeffaf şekilde hazırlıyor, maddeleri maliklerle tek tek gözden
                geçiriyoruz. Teklifimizi diğer firmaların teklifleriyle aynı ölçütler üzerinden karşılaştırmanızı da
                doğal karşılıyoruz.
              </p>
              <p>
                1984&apos;ten bu yana kentsel dönüşüm projeleri yürütüyoruz; 2010&apos;dan beri çalışmalarımızı
                Bakırköy&apos;de yoğunlaştırıyoruz. Bir firmayı değerlendirirken en sağlam bilgi, bitirdiği binalardır:
                tamamladığımız ve devam eden işleri{" "}
                <Link href="/projeler" className={linkClass}>
                  Projeler
                </Link>{" "}
                sayfasında görebilirsiniz. Sürecin tüm aşamalarını ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz. Sözleşmenin hukuki yönü için{" "}
                <Link href="/kentsel-donusum-avukati-bakirkoy" className={linkClass}>
                  kentsel dönüşüm avukatı
                </Link>{" "}
                sayfamıza bakabilirsiniz.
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

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Sonuç</h2>
              <p>
                Doğru müteahhit, en yüksek rakamı yazan değil; söz verdiğini yazıya döken ve bitirdiği işleri
                gösterebilen firmadır. Teklifleri aynı ölçütlerle karşılaştırın, anlaşma modelini binanızın koşullarına
                göre seçin ve imzadan önce sözleşmeyi dikkatle inceleyin.
              </p>
            </section>
          </div>

          <section id="iletisim" className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">İletişim</h2>
            <p className="mt-4 text-porcelain/75">
              Elinizdeki teklifleri somut bir proje üzerinden değerlendirebilmeniz için önce binanızı yerinde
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
