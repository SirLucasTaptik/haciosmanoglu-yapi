import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { FaqList } from "@/components/sections/FaqList";

const PATH = "/istanbul-kentsel-donusum";

export const metadata: Metadata = {
  title: { absolute: "İstanbul Kentsel Dönüşüm | Hacıosmanoğlu Yapı" },
  description:
    "İstanbul kentsel dönüşüm sürecinde 1984'ten bu yana iki nesildir çalışan Hacıosmanoğlu Yapı: riskli yapı tespiti, anlaşma, ruhsat, inşaat ve teslim.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "İstanbul Kentsel Dönüşüm | Hacıosmanoğlu Yapı",
    description:
      "İstanbul kentsel dönüşüm sürecinde 1984'ten bu yana iki nesildir çalışan Hacıosmanoğlu Yapı: riskli yapı tespiti, anlaşma, ruhsat, inşaat ve teslim.",
    url: PATH,
  },
};

const linkClass = "font-medium text-gold-dark underline underline-offset-4";

export default function IstanbulUrbanRenewalPage() {
  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "İstanbul Kentsel Dönüşüm" }]} />

          <header className="mt-6">
            <SectionEyebrow>Kentsel dönüşüm</SectionEyebrow>
            <h1 className="font-display text-display-lg text-ink">İstanbul kentsel dönüşüm.</h1>
            <p className="mt-6 text-lg leading-relaxed text-inkMuted">
              İstanbul&apos;da farklı dönemlerde inşa edilmiş çok sayıda konut ve iş yeri bulunuyor. Yapı yaşı, taşıyıcı
              sistem, zemin özellikleri ve deprem performansı, bina güvenliğinin değerlendirilmesini önemli hale
              getiriyor. Kentsel dönüşümün amacı yalnızca eski binaları yenilemek değil; deprem riskini azaltmak, yapı
              güvenliğini artırmak ve güncel yönetmeliklere uygun yaşam alanları oluşturmaktır.
            </p>
          </header>

          <div className="mt-12 space-y-4 text-base leading-relaxed text-inkMuted">
            <h2 className="font-display text-display-md text-ink">İstanbul&apos;da iki nesildir kentsel dönüşüm.</h2>
            <p>
              Hacıosmanoğlu Yapı, 1984 yılında İrfan Cem Hacıosmanoğlu tarafından kuruldu. 1984 ile 2010 yılları
              arasında İstanbul&apos;un Bağcılar, Güneşli ve Güngören bölgelerinde kentsel dönüşüm projeleri yürüttük.
              2010&apos;dan bugüne ise Bakırköy bölgesinde kentsel dönüşüm projeleri gerçekleştiriyoruz. Bugün 1. nesil
              İrfan Cem Hacıosmanoğlu ve 2. nesil Ömer Faruk Hacıosmanoğlu birlikte çalışıyor. Hikayemizin ayrıntılarını{" "}
              <Link href="/hakkimizda" className={linkClass}>
                hakkımızda
              </Link>{" "}
              sayfasında, tamamladığımız ve devam eden binaları{" "}
              <Link href="/projeler" className={linkClass}>
                projelerimiz
              </Link>{" "}
              sayfasında inceleyebilirsiniz.
            </p>
          </div>

          <div className="mt-12 space-y-4 text-base leading-relaxed text-inkMuted">
            <h2 className="font-display text-display-md text-ink">İstanbul kentsel dönüşüm süreci nasıl işler?</h2>
            <p>
              6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamında yürütülen süreç,
              binanın mevcut durumunun değerlendirilmesiyle başlar. Resmi riskli yapı tespiti, Bakanlık tarafından
              lisanslandırılmış kurum ve kuruluşlar aracılığıyla yapılır. Ardından maliklerin bilgilendirilmesi ve
              sözleşme, mimari proje ve ruhsat, yıkım ve yeni yapının inşası, son olarak iskân ve teslim aşamaları
              gelir.
            </p>
            <p>
              Anlaşma aşamasında kat karşılığı veya nakit anlaşma seçenekleri değerlendirilir. Kat karşılığı modelde
              inşaat masraflarını firmamız üstlenir; malikler yeni binadan önceden belirlenen oranda bağımsız bölüm
              alır. Nakit modelde ise inşaat bedeli malikler tarafından karşılanır. Binanızın imar durumuna ve
              beklentilerinize göre size uygun modeli keşif sonrasında birlikte belirliyoruz.
            </p>
            <p>
              İnşaat boyunca her aşamada ilerleme yüzdesini ve şantiye fotoğraflarını düzenli olarak paylaşıyoruz; teslim
              tarihini sözleşmeyle güvence altına alıyoruz.
            </p>
          </div>

          <ProcessStepsSection className="mt-12" />

          <div className="mt-12 space-y-4 text-base leading-relaxed text-inkMuted">
            <h2 className="font-display text-display-md text-ink">Destekler ve resmi kurumlar.</h2>
            <p>
              6306 sayılı Kanun kapsamında, gerekli şartları sağlayan hak sahipleri için kira yardımı, kredi faiz
              desteği ve bazı vergi, harç ve ücret muafiyetleri gibi destek mekanizmaları bulunur. Desteklerin kapsamı,
              tutarı ve uygunluk koşulları güncel mevzuata göre değişebileceğinden başvuru öncesinde resmi kaynaklardan
              bilgi alınmalıdır.
            </p>
            <p>
              İstanbul Büyükşehir Belediyesi bünyesindeki Kentsel Dönüşüm Masası, vatandaşların kentsel dönüşüm
              süreçleri hakkında bilgi edinmesine ve teknik, hukuki ve sosyal destek mekanizmalarına ulaşmasına yardımcı
              olur. Süreç, başvuru adımları, resmi bağlantılar ve firma seçiminde dikkat edilecek noktalar için{" "}
              <Link href="/bakirkoy-kentsel-donusum-rehberi" className={linkClass}>
                Bakırköy ve İstanbul Kentsel Dönüşüm Rehberi
              </Link>
              &apos;mize göz atabilirsiniz.
            </p>
          </div>

          <div className="mt-12 rounded-3xl bg-obsidian p-6 text-porcelain md:p-8">
            <p className="font-display text-xl font-bold">Binanızın riskini merak ediyor musunuz?</p>
            <p className="mt-2 text-sm text-porcelain/70">
              9 kısa soruyla 1 dakikada ön fikir edinin. Resmi tespitin yerini tutmaz, ama nereden başlayacağınızı
              gösterir.
            </p>
            <Button href="/binam-riskli-mi" className="mt-5">
              Binam riskli mi? <ArrowRight size={16} />
            </Button>
          </div>

          <FaqList
            questions={[
              "Binamın riskli olup olmadığını nasıl öğrenirim?",
              "Kat malikleri arasında oy birliği gerekli mi?",
              "Kira yardımı alabilir miyim?",
              "Kat karşılığı ile nakit anlaşma arasındaki fark nedir?",
              "Ücretsiz keşif için ne yapmalıyım?",
            ]}
            className="mt-16"
          />

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href="/iletisim">
              Ücretsiz keşif için iletişime geçin <ArrowRight size={16} />
            </Button>
            <Button href="/projeler" variant="outline">
              Projelerimizi inceleyin
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
