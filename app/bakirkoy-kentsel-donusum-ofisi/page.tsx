import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/bakirkoy-kentsel-donusum-ofisi";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";
const TITLE = "Bakırköy Kentsel Dönüşüm Ofisi";
const DESCRIPTION =
  "Bakırköy kentsel dönüşüm ofisimiz Kartaltepe'de: ücretsiz keşif, kat karşılığı ve nakit anlaşma seçenekleri, Bakırköy'deki projelerimiz ve iletişim.";

export const metadata: Metadata = {
  title: { absolute: "Bakırköy Kentsel Dönüşüm Ofisi | HACIOSMANOĞLU YAPI" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Bakırköy Kentsel Dönüşüm Ofisi | HACIOSMANOĞLU YAPI",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

const FAQ = [
  {
    q: "Bakırköy'de binam için nasıl teklif alırım?",
    a: "Telefon, WhatsApp veya e-postayla bize ulaşmanız yeterli. Önce binanızı yerinde görüp ücretsiz keşif yapıyor, kat karşılığı ya da nakit anlaşma seçeneklerinden size uygun olanı keşfin ardından sizinle birlikte belirliyoruz.",
  },
  {
    q: "Hacıosmanoğlu Yapı'nın Bakırköy'deki ofisi nerede?",
    a: "Ofisimiz Kartaltepe Mahallesi'nde, İncirli Caddesi No:16/1 adresinde bulunuyor. Gelmeden önce telefon ya da WhatsApp ile haber vermeniz, sizi doğru kişiyle buluşturmamızı kolaylaştırır.",
  },
  {
    q: "Ofisiniz belediyenin kentsel dönüşüm birimi mi?",
    a: "Hayır. Burası özel bir yapı firmasının ofisidir. Resmi işlemler için Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü'ne ve ilgili kamu kurumlarına başvurulur; biz binanızın keşfi, anlaşma, ruhsat süreci, yıkım ve inşaat aşamalarında yanınızda oluruz.",
  },
  {
    q: "Ofise gelirken yanımda neler olmalı?",
    a: "Binanın açık adresi, tapu bilgileri ve elinizde varsa daha önce hazırlanmış teknik raporlar ilk görüşmede işinizi hızlandırır. Belgeleriniz eksikse de gelebilirsiniz; neyin gerektiğini birlikte belirleriz.",
  },
  {
    q: "Ön görüşme ve keşif ücretli mi?",
    a: "Hayır. Binanızı yerinde inceleyip ön değerlendirmeyi herhangi bir ücret talep etmeden yapıyoruz.",
  },
  {
    q: "Ofise gelmeden de görüşebilir miyiz?",
    a: "Evet. Telefon, WhatsApp veya e-posta ile ulaşabilirsiniz. Keşif için binanıza biz geliriz; ofis görüşmesini dilerseniz daha sonra planlarız.",
  },
];

export default async function BakirkoyKentselDonusumOfisiPage() {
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
              Bakırköy Kentsel Dönüşüm Ofisi
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              Binası için yüz yüze konuşabileceği bir Bakırköy kentsel dönüşüm ofisi arayan maliklere kapımız açık.
              Hacıosmanoğlu Yapı&apos;nın ofisi Kartaltepe&apos;de, İncirli Caddesi üzerinde. Burada binanızın durumunu,
              anlaşma seçeneklerini ve inşaat sürecini sizinle tek tek konuşuyor, sorularınıza açık yanıtlar veriyoruz.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              Not: Bu sayfa özel bir yapı firmasının ofisini tanıtır. Belediyenin resmi birimini arıyorsanız{" "}
              <Link href="/bakirkoy-kentsel-donusum-mudurlugu" className={linkClass}>
                Bakırköy Kentsel Dönüşüm Müdürlüğü
              </Link>{" "}
              sayfamıza bakabilirsiniz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy&apos;de inşaat için kime başvurmalı, nasıl teklif alınır?
              </h2>
              <p>
                Bakırköy&apos;de konut inşaatı veya kentsel dönüşüm için bölgede çalışan, bitirdiği binaları adresiyle
                gösterebilen bir yapı firmasına başvurmanızı öneririz. Hacıosmanoğlu Yapı 2010&apos;dan bu yana
                Bakırköy&apos;de çalışıyor ve ofisi Kartaltepe&apos;de. Teklif almak için bizi arayabilir, WhatsApp&apos;tan
                ya da e-postayla yazabilirsiniz; önce binanızı ücretsiz keşifle yerinde inceliyor, teklifimizi bu
                inceleme üzerinden hazırlıyoruz.
              </p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Telefon, WhatsApp veya e-postayla ulaşın ya da Kartaltepe&apos;deki ofisimize gelin.</li>
                <li>Binanızın adresini, tapu bilgilerini ve varsa teknik raporlarını paylaşın.</li>
                <li>Binanıza gelip ücretsiz keşif ve ön değerlendirme yapalım.</li>
                <li>
                  Kat karşılığı veya nakit anlaşma seçeneklerinden binanıza uygun olanı maliklerle birlikte belirleyelim.
                </li>
                <li>Sözleşme taslağını maddeleriyle birlikte gözden geçirin; dilerseniz avukatınıza inceletin.</li>
              </ol>
              <p>
                Birden fazla firmadan teklif alıyorsanız teklifleri aynı ölçütlerle yan yana koymak için{" "}
                <Link href="/muteahhit-secimi-ve-teklif-karsilastirma" className={linkClass}>
                  müteahhit seçimi ve teklif karşılaştırma
                </Link>{" "}
                sayfamıza göz atabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy kentsel dönüşüm ofisi olarak neler yapıyoruz?
              </h2>
              <p>
                1984&apos;te İrfan Cem Hacıosmanoğlu tarafından kurulan firmamız, bugün ikinci nesilde Ömer Faruk
                Hacıosmanoğlu ile birlikte çalışıyor. 2010&apos;dan bu yana işlerimizi Bakırköy&apos;de yoğunlaştırdığımız
                için ofisimizi de projelerimize yakın, ilçenin içinde tuttuk. Kentsel dönüşüm ofisi Bakırköy&apos;de olan
                bir firmayla çalışmak; şantiyeyi görmenizi, ekibe kolayca ulaşmanızı ve süreci yakından izlemenizi sağlar.
              </p>
              <p>
                Ofisimize gelen maliklerle ilk olarak binanın bugünkü durumunu konuşuyoruz: yapının yaşı, varsa daha önce
                hazırlanmış raporlar ve komşular arasındaki karar süreci. Binanızın riskli olup olmadığından emin
                değilseniz, görüşmeden önce{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                sayfamızdaki kısa testle bir ön fikir edinebilirsiniz. Bu test resmi tespitin yerine geçmez, ancak hangi
                sorularla başlayacağınızı netleştirir.
              </p>
              <p>
                Görüşmenin ikinci kısmında anlaşma seçeneklerini anlatıyoruz. Kat karşılığı modelde inşaat giderlerini
                firmamız üstlenir ve malikler yeni binada önceden belirlenen oranda bağımsız bölüm sahibi olur; nakit
                modelde ise inşaat bedelini malikler karşılar. Hangisinin size uygun olduğunu binanın imar durumu ve
                beklentileriniz belirler; bu yüzden kararı ücretsiz keşiften sonra birlikte veriyoruz. Sözleşme
                imzalamadan önce{" "}
                <Link href="/blog/kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde" className={linkClass}>
                  kat karşılığı sözleşmesinde dikkat edilecek maddeleri
                </Link>{" "}
                okumanızı öneririz.
              </p>
              <p>
                Neden bizimle çalışmalısınız? 1984–2010 yılları arasında Bağcılar, Güneşli ve Güngören&apos;de, sonrasında
                Bakırköy&apos;de dönüşüm projeleri yürüttük. Bakırköy&apos;de teslim ettiğimiz ve inşaatı süren binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  projelerimiz
                </Link>{" "}
                arasında görebilirsiniz. Teslim tarihini sözleşmeye yazıyor, inşaat boyunca şantiyeden fotoğraflarla
                sizi bilgilendiriyoruz. Ofis ziyareti için randevu almak ya da önce telefonda konuşmak isterseniz{" "}
                <Link href="/iletisim" className={linkClass}>
                  iletişim
                </Link>{" "}
                sayfamızdan bize ulaşabilirsiniz.
              </p>
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h3 className="font-semibold text-ink">{contact.companyName}</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                    {contact.address}
                  </li>
                  <li className="flex gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a href={`tel:${contact.phoneHref}`} className="hover:text-gold-dark">
                      {contact.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a href={`mailto:${contact.email}`} className="hover:text-gold-dark">
                      {contact.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-gold" />
                    <a href={contact.googleProfileUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Konum ve yol tarifi
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy özelinde dikkat edilmesi gerekenler
              </h2>
              <p>
                Ofisimize gelmeden önce hangi işin kime ait olduğunu bilmek zaman kazandırır. Resmi riskli yapı tespiti,
                Bakanlık tarafından lisanslandırılmış kuruluşlarca yapılır; bu hizmete{" "}
                <a
                  href="https://www.turkiye.gov.tr/csb-riskli-yapi-tespiti-4609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  e-Devlet
                </a>{" "}
                üzerinden de ulaşılabilir. Ruhsat ve belediye işlemleri ise ilgili kamu birimlerinde yürür. Bizim
                rolümüz; binanızı değerlendirmek, size uygun anlaşma modelini anlatmak ve izinlerden teslime kadar inşaat
                tarafını üstlenmektir.
              </p>
              <p>
                Bakırköy&apos;de birçok binada en çok konuşulan konu, maliklerin ortak karara varmasıdır. 2023
                değişikliğiyle kararın arsa payları oranında alınabildiğini anlatan{" "}
                <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className={linkClass}>
                  salt çoğunluk kuralı
                </Link>{" "}
                yazımızı görüşmeden önce okumanızı öneririz. Başvurudan teslime tüm adımları ise{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızda bulabilirsiniz. Süreç, mevzuat ve sözleşmelerle ilgili diğer yazılarımıza{" "}
                <Link href="/blog" className={linkClass}>
                  kentsel dönüşüm blogumuzdan
                </Link>{" "}
                ulaşabilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bölgedeki işlerimiz</h2>
              <p>
                Ofisimizin bulunduğu İncirli Caddesi&apos;nde, No:16&apos;daki Defne Apartmanı&apos;nı 2023 yılında
                tamamlayarak hak sahiplerine teslim ettik. Zuhuratbaba Mahallesi&apos;nde Zümrütbahçe Sokak
                No:11&apos;deki Mine Apartmanı 2023&apos;te, Yeni İncirli Yolu No:23&apos;teki Mine Apartmanı ise
                2020&apos;de teslim edildi. Bakırköy&apos;deki{" "}
                <Link href="/projeler/bakirkoy-yuce-tarla-cad-makkas" className={linkClass}>
                  Yüce Tarla Cad. Makkas binası
                </Link>{" "}
                da tamamlanan işlerimiz arasında.{" "}
                <Link href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi" className={linkClass}>
                  Zuhuratbaba Caddesi dört yol köşesindeki binamızın
                </Link>{" "}
                inşaatı devam ediyor. Tamamlanan ve devam eden tüm binalarımızı{" "}
                <Link href="/projeler" className={linkClass}>
                  projeler
                </Link>{" "}
                sayfasında fotoğraflarıyla inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Süreç ve süre</h2>
              <p>
                Ofisteki ilk görüşmenin ardından binanıza gelip ücretsiz keşif yapıyoruz. Sonra sırasıyla zemin etüdü,
                kat karşılığı veya nakit anlaşma, ruhsat ve yıkım, inşaat ve anahtar teslimi geliyor. İnşaat süresince
                ilerlemeyi fotoğraflarla düzenli olarak paylaşıyoruz. Toplam süre binanın büyüklüğüne, maliklerin
                anlaşmasına ve ruhsat işlemlerine bağlı olduğu için net takvimi keşiften sonra çıkarıyor ve sözleşmeye
                yazıyoruz. İstanbul genelindeki çalışmalarımızın özeti için{" "}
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
              Ofisimizde görüşelim
            </h2>
            <p className="mt-4 text-porcelain/75">
              Binanızla ilgili sorularınızı Kartaltepe&apos;deki ofisimizde ya da telefonda konuşalım. Arayın veya
              WhatsApp&apos;tan yazın; ücretsiz keşif için randevunuzu birlikte belirleyelim.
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
