import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { FaqList } from "@/components/sections/FaqList";
import { PROCESS_STEPS } from "@/lib/data/staticContent";
import { getContactInfo } from "@/lib/sanity/content";

const PATH = "/kentsel-donusum-istanbul";
const DESCRIPTION =
  "Kentsel dönüşüm İstanbul: 1984'ten bu yana Bağcılar, Güneşli, Güngören ve Bakırköy'de dönüşüm yapan Hacıosmanoğlu Yapı ile süreç, haklar ve ücretsiz keşif.";

export const metadata: Metadata = {
  title: "Kentsel Dönüşüm İstanbul",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Kentsel Dönüşüm İstanbul | Hacıosmanoğlu Yapı",
    description: DESCRIPTION,
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

export default async function KentselDonusumIstanbulPage() {
  const contact = await getContactInfo();

  return (
    <div className="bg-canvas">
      <article className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Kentsel Dönüşüm İstanbul" }]} />

          <header className="mt-6">
            <SectionEyebrow>İstanbul</SectionEyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
              Kentsel Dönüşüm İstanbul: 1984&apos;ten Bu Yana Güvenli Yapılar
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              İstanbul&apos;da kentsel dönüşüm; deprem riski, eski yapı stoku ve bina güvenliği nedeniyle pek çok mülk
              sahibinin gündeminde. Hacıosmanoğlu Yapı olarak 40 yılı aşkın süredir İstanbul&apos;da riskli yapıları
              güvenli ve değerli konutlara dönüştürmek isteyen ailelere, süreci baştan sona şeffaf ve öngörülebilir kılan
              güvenilir bir yol arkadaşı olmayı amaçlıyoruz.
            </p>
          </header>

          <div className="mt-12 space-y-12 text-base leading-relaxed text-inkMuted">
            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da kentsel dönüşüm deneyimimiz
              </h2>
              <p>
                Hacıosmanoğlu Yapı, 1984 yılında kurucumuz İrfan Cem Hacıosmanoğlu tarafından kuruldu. 1984 ile 2010
                yılları arasında Bağcılar, Güneşli ve Güngören bölgelerinde kentsel dönüşüm projeleri yürüttük.
                2010&apos;dan bu yana ise Bakırköy bölgesinde kentsel dönüşüm projelerine odaklanıyoruz.
              </p>
              <p>
                Bugün 1. nesil İrfan Cem Hacıosmanoğlu ve 2. nesil Ömer Faruk Hacıosmanoğlu birlikte çalışıyor. Firmamızın
                hikayesini{" "}
                <Link href="/hakkimizda" className={linkClass}>
                  Hakkımızda
                </Link>{" "}
                sayfasında, tamamladığımız ve devam eden binaları{" "}
                <Link href="/projeler" className={linkClass}>
                  Projeler
                </Link>{" "}
                sayfasında inceleyebilirsiniz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                İstanbul&apos;da kentsel dönüşüm süreci nasıl işler?
              </h2>
              <p>
                İstanbul&apos;daki riskli yapı dönüşümleri 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi
                Hakkında Kanun kapsamında yürütülür.{" "}
                <Link href="/riskli-yapi-tespiti-ve-karot" className={linkClass}>
                  Riskli yapı tespiti
                </Link>
                , Bakanlık tarafından lisanslandırılmış kurum ve
                kuruluşlar aracılığıyla yapılır. Bizimle çalıştığınızda süreç genel olarak şu adımlarla ilerler:
              </p>
              <ol className="mt-6 space-y-4">
                {PROCESS_STEPS.map((s) => (
                  <li key={s.step} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4">
                    <span className="font-display text-2xl font-bold text-gold">{s.step}</span>
                    <div>
                      <h3 className="font-semibold text-ink">{s.title}</h3>
                      <p className="mt-1 text-sm">{s.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p>
                Binanızın durumu hakkında ön fikir edinmek isterseniz 9 kısa sorudan oluşan{" "}
                <Link href="/binam-riskli-mi" className={linkClass}>
                  Binam riskli mi?
                </Link>{" "}
                testini kullanabilirsiniz. Test resmi tespitin yerini tutmaz, ama nereden başlayacağınızı gösterir.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Kat karşılığı mı, nakit anlaşma mı?
              </h2>
              <p>
                Kat karşılığı modelde inşaat masraflarını firmamız üstlenir; malikler yeni binadan önceden belirlenen
                oranda bağımsız bölüm alır. Nakit modelde ise inşaat bedeli malikler tarafından karşılanır. Binanızın imar
                durumuna ve beklentilerinize göre size uygun modeli keşif sonrasında birlikte belirliyoruz.
              </p>
              <p>
                Her sözleşmeyi riskli yapı mevzuatına uyumlu şekilde hazırlıyor, taahhüt ettiğimiz teslim tarihine bağlı
                şeffaf bir inşaat takvimi sunuyoruz. İnşaat süresince her aşamada ilerleme yüzdesini ve şantiye
                fotoğraflarını düzenli olarak paylaşıyoruz.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                Bakırköy ve İstanbul için ayrıntılı rehber
              </h2>
              <p>
                Riskli yapı tespiti başvurusu, Bakırköy Belediyesi Kentsel Dönüşüm Müdürlüğü, İBB Kentsel Dönüşüm Masası,
                kira yardımı gibi devlet destekleri ve hukuki süreç hakkında resmi kaynak bağlantılarını içeren detaylı
                bilgiye{" "}
                <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                  Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi
                </Link>{" "}
                sayfamızdan ulaşabilirsiniz.
              </p>
            </section>
          </div>

          <FaqList
            questions={[
              "Binamın riskli olup olmadığını nasıl öğrenirim?",
              "Kat malikleri arasında oy birliği gerekli mi?",
              "Kira yardımı alabilir miyim?",
              "Vergi ve harç muafiyeti var mı?",
              "Ücretsiz keşif için ne yapmalıyım?",
            ]}
            className="mt-16"
            withJsonLd
          />

          <section className="mt-16 rounded-3xl bg-obsidian p-8 text-porcelain md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              İstanbul&apos;da kentsel dönüşüm için ücretsiz keşif
            </h2>
            <p className="mt-4 text-porcelain/75">
              Telefon, WhatsApp veya e-posta ile bize ulaşmanız yeterli. Ekibimiz binanızı yerinde inceler ve ön
              değerlendirmeyi hiçbir ücret talep etmeden yapar.
            </p>
            <p className="mt-4 text-sm text-porcelain/75">
              {contact.address} · {contact.phone}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/iletisim">
                İletişime Geçin <ArrowRight size={16} />
              </Button>
              <Button href="/projeler" variant="outline">
                Projelerimizi İnceleyin
              </Button>
            </div>
          </section>
        </div>
      </article>
      <Footer />
    </div>
  );
}
