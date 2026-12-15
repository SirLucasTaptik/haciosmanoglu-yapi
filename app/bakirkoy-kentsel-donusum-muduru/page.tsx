import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/bakirkoy-kentsel-donusum-muduru";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy Kentsel Dönüşüm Müdürü";
const DESCRIPTION =
  "Bakırköy kentsel dönüşüm müdürü ile görüşmek isteyenler için: müdürlüğe nasıl ulaşılır, hangi belgelerle gidilir ve sonrasında süreç nasıl ilerler?";

export const metadata: Metadata = {
  title: { absolute: "Bakırköy Kentsel Dönüşüm Müdürü | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Bakırköy Kentsel Dönüşüm Müdürü | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Bakırköy kentsel dönüşüm müdürü kimdir?",
    a: "Müdür, Bakırköy Belediyesi bünyesindeki Kentsel Dönüşüm Müdürlüğü'nün yöneticisidir. Görevdeki kişi zaman içinde değişebildiği için güncel bilgiyi Bakırköy Belediyesi'nin resmi web sitesindeki müdürlük sayfasından öğrenmenizi öneririz.",
  },
  {
    q: "Müdürle doğrudan görüşme randevusu nasıl alınır?",
    a: "Randevu ve görüşme talepleri için müdürlüğün resmi iletişim kanallarını kullanmak en doğru yoldur. Telefon, e-posta ve adres bilgilerini Bakırköy Kentsel Dönüşüm Müdürlüğü sayfamızda topladık; ziyaret öncesi güncelliğini resmi siteden teyit edin.",
  },
  {
    q: "Hacıosmanoğlu Yapı müdürlük adına işlem yapabilir mi?",
    a: "Hayır. Hacıosmanoğlu Yapı özel bir yapı firmasıdır; resmi başvuru ve kararlar kamu kurumlarına aittir. Biz binanızın keşfi, anlaşma, ruhsat süreci, yıkım ve inşaat aşamalarında malik tarafında destek veririz.",
  },
  {
    q: "Görüşmeden sonra binam için ilk adım ne olmalı?",
    a: "Binanızın durumunu netleştirmek için ücretsiz keşif talep edebilirsiniz. Yerinde inceleme sonrası ön değerlendirmeyi ve kat karşılığı ya da nakit anlaşma seçeneklerini sizinle paylaşırız.",
  },
];

export default async function BakirkoyKentselDonusumMuduruPage() {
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
              Bakırköy Kentsel Dönüşüm Müdürü
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Bakırköy kentsel dönüşüm müdürü ile görüşmek isteyen bina sahipleri genellikle aynı sorularla yola çıkar:
              Kime, nasıl ulaşırım? Yanıma ne almalıyım? Görüşmeden sonra ne yapmalıyım? Bu sayfada bu soruların
              yanıtlarını, resmi kanallara yönlendiren bağlantılarla birlikte sade bir dille derledik.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Hacıosmanoğlu Yapı bir kamu kurumu değildir. Bakırköy&apos;de kentsel dönüşüm projeleri yürüten özel
              bir yapı firması olarak malikleri bilgilendirmek amacıyla bu sayfayı hazırladık.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy için kentsel dönüşüm müdürüne ulaşmak
              </h2>
              <p>
                Müdür, Bakırköy Belediyesi&apos;ne bağlı Kentsel Dönüşüm Müdürlüğü&apos;nün yöneticisidir. Görevdeki
                kişinin adı zamanla değişebileceği için burada bir isim vermiyoruz; güncel yönetici bilgisi ve iletişim
                kanalları için{" "}
                <a
                  href="https://www.bakirkoy.bel.tr/tr/mudurluk/kentsel-donusum-mudurlugu/iletisim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Bakırköy Belediyesi&apos;nin resmi müdürlük sayfası
                </a>{" "}
                en güvenilir kaynaktır.
              </p>
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h3 className="font-semibold text-ink">Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü web sitesi</h3>
                <p className="mt-3 text-sm">
                  <a
                    href="https://www.bakirkoy.bel.tr/tr/mudurluk/kentsel-donusum-mudurlugu/iletisim"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} inline-flex items-center gap-2`}
                  >
                    bakirkoy.bel.tr – Kentsel Dönüşüm Müdürlüğü <ArrowUpRight size={16} />
                  </a>
                </p>
              </div>
              <p>
                Müdürlüğün adresini, telefonunu ve e-posta adresini ayrı bir sayfada bir araya getirdik:{" "}
                <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Müdürlüğü
                </Link>
                . Çoğu soru, müdürle birebir görüşmeye gerek kalmadan birim çalışanları tarafından yanıtlanabilir. Bu
                nedenle önce telefonla arayıp konunuzu kısaca anlatmanız, sizi doğru kişiye yönlendirmelerini
                kolaylaştırır.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Dönüşüm sürecindeki her adım belediyeye ait değildir. Riskli yapı tespiti, 6306 sayılı Kanun
                kapsamında Bakanlıkça lisanslandırılmış kuruluşlar tarafından yapılır ve bu hizmete{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden ulaşılabilir. Görüşme talebinizi iletirken sorunuzun tespit, karar, ruhsat ya da inşaat
                aşamalarından hangisine ait olduğunu belirtirseniz zaman kaybetmezsiniz.
              </p>
              <p>
                Yanınızda binanın açık adresi, ada ve parsel bilgisi, tapu kayıtları ve varsa önceki teknik raporlar
                bulunsun. Komşularınızla henüz ortak karara varmadıysanız{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımız, karar aşamasını anlamanıza yardımcı olur. Tüm adımları resmi kaynaklarla birlikte görmek için{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamıza göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                1984&apos;te kurulan firmamız, 2010&apos;dan beri Bakırköy&apos;de çalışıyor. Zuhuratbaba
                Mahallesi&apos;ndeki Mine Apartmanı 2020&apos;de tamamlanıp hak sahiplerine teslim edildi;{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki projemiz
                </Link>{" "}
                ise devam ediyor. Tamamlanan ve süren diğer binalarımız{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında yer alıyor.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Resmi tarafta bilgi aldıktan sonra binanız için somut bir plan gerekir. Bizimle süreç ücretsiz keşifle
                başlar; ardından zemin etüdü ve teknik analiz, kat karşılığı veya nakit anlaşma, yasal izinler, yıkım
                ve inşaat aşamaları gelir ve iş anahtar teslimiyle biter. Toplam süre binanın büyüklüğüne ve izin
                süreçlerine bağlı olduğundan, takvimi keşfin ardından sözleşmeyle netleştiririz. İstanbul genelindeki
                hizmetimiz için{" "}
                <Link href="/kentsel-donusum-istanbul" className={linkClass}>
                  Kentsel Dönüşüm İstanbul
                </Link>{" "}
                sayfasını inceleyebilirsiniz.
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
              Binanız için bir sonraki adımı birlikte atalım
            </h2>
            <p className="mt-4 text-porcelain/75">
              Resmi görüşmenizden önce ya da sonra binanızı konuşmak isterseniz bize telefon, WhatsApp veya e-posta ile
              ulaşın; ücretsiz keşif için randevu planlayalım.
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
            Müdür ve müdürlükle ilgili bilgiler bilgilendirme amaçlıdır; güncel bilgi için Bakırköy Belediyesi&apos;nin
            resmi web sitesini kontrol ediniz.
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
