import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

// Ana sayfada "Bakırköy kentsel dönüşüm" konusunu anlatan bölüm.
// Yalnızca sitede zaten yer alan bilgiler kullanılır (kuruluş yılı, adres, süreç, projeler).
const BAKIRKOY_FAQ = [
  {
    question: "Bakırköy'de kentsel dönüşüme nereden başlamalıyım?",
    answer:
      "İlk adım binanızın durumunu öğrenmektir. Bize ulaştığınızda ekibimiz binanızı yerinde inceler ve ücretsiz ön değerlendirme yapar. Ön fikir edinmek için sitemizdeki \"Binam riskli mi?\" testini de kullanabilirsiniz.",
  },
  {
    question: "Bakırköy kentsel dönüşüm firmaları arasında seçim yaparken nelere dikkat etmeliyim?",
    answer:
      "Firmanın bölgede tamamladığı projelere, sözleşmenin riskli yapı mevzuatına uygunluğuna, teslim tarihinin sözleşmeyle güvenceye alınıp alınmadığına ve inşaat süresince nasıl bilgilendirme yapıldığına bakmanızı öneririz. Tamamlanan ve devam eden projelerimizi Projeler sayfasında inceleyebilirsiniz.",
  },
  {
    question: "Kentsel dönüşüm Bakırköy'de hangi anlaşma modelleriyle yapılıyor?",
    answer:
      "Kat karşılığı ve nakit anlaşma seçeneklerini sunuyoruz. Binanızın imar durumuna ve beklentilerinize göre size uygun modeli keşif sonrasında birlikte belirliyoruz.",
  },
  {
    question: "Ofisinizi ziyaret edebilir miyim?",
    answer:
      "Elbette. Ofisimiz Kartaltepe, İncirli Caddesi'nde, Bakırköy'dedir. Ziyaret öncesinde telefon veya WhatsApp üzerinden bize ulaşabilirsiniz.",
  },
] as const;

export function BakirkoyRenewalSection() {
  return (
    <div className="container-page">
      <div className="mx-auto max-w-3xl">
        <SectionEyebrow>Bakırköy</SectionEyebrow>
        <h2 className="font-display text-display-md text-ink">Bakırköy kentsel dönüşüm firması: süreç, bölge ve neden biz.</h2>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-inkMuted">
          <p>
            Hacıosmanoğlu Yapı, 1984&apos;ten bu yana Bakırköy&apos;de faaliyet gösteren bir kentsel dönüşüm firması ve
            aile şirketidir. Ofisimiz
            Kartaltepe&apos;de, İncirli Caddesi üzerindedir ve Bakırköy&apos;de 40 yılı aşkın kentsel dönüşüm
            tecrübesine sahibiz. Kurucumuz İrfan Cem Hacıosmanoğlu&apos;nun başlattığı bu yolculuğu bugün ikinci nesil
            Ömer Faruk Hacıosmanoğlu ile birlikte sürdürüyoruz.
          </p>

          <h3 className="pt-2 font-semibold text-ink">Kentsel dönüşüm Bakırköy&apos;de nasıl işler?</h3>
          <p>
            Süreç, binanızın yerinde incelendiği ücretsiz keşifle başlar. Ardından zemin etüdü yapılır ve teknik analiz
            raporlanır. Riskli yapı tespiti, 6306 sayılı Kanun kapsamında Bakanlık tarafından lisanslandırılmış
            kuruluşlarca gerçekleştirilir. Maliklerle kat karşılığı veya nakit anlaşma seçeneklerinden uygun olanı
            belirlendikten sonra yasal izinler alınır ve yıkım yapılır. İnşaat süresince ilerleme yüzdesini ve şantiye
            fotoğraflarını düzenli olarak paylaşır, süreci anahtar teslimi ve garanti belgeleriyle tamamlarız.
            Riskli yapılarda maliklerin karar alma oranıyla ilgili 2023 değişikliğini{" "}
            <Link href="/blog/kentsel-donusumde-salt-cogunluk-kurali" className="font-semibold text-gold hover:underline">
              Kentsel dönüşümde salt çoğunluk kuralı
            </Link>{" "}
            yazımızda anlattık.
          </p>

          <h3 className="pt-2 font-semibold text-ink">Bölgedeki projelerimiz</h3>
          <p>
            Bakırköy&apos;de Zuhuratbaba, İncirli, Kubilay ve Zümrütbahçe gibi noktalarda tamamladığımız ve devam eden
            kentsel dönüşüm projelerimizin her birini fotoğraflarıyla{" "}
            <Link href="/projeler" className="font-semibold text-gold hover:underline">
              Projeler
            </Link>{" "}
            sayfasında inceleyebilirsiniz. Örneğin Zuhuratbaba Mahallesi&apos;ndeki{" "}
            <Link
              href="/projeler/bakirkoy-yeni-incirli-yolu-no-23-mine-apt"
              className="font-semibold text-gold hover:underline"
            >
              Yeni İncirli Yolu No:23 Mine Apt.
            </Link>{" "}
            2020 yılında tamamlanarak hak sahiplerine teslim edildi;{" "}
            <Link
              href="/projeler/bakirkoy-zuhuratbaba-cad-dort-yol-kosesi"
              className="font-semibold text-gold hover:underline"
            >
              Zuhuratbaba Cad. Dört Yol Köşesi
            </Link>{" "}
            projemizin inşaatı ise devam ediyor. Yüce Tarla Caddesi&apos;ndeki{" "}
            <Link href="/projeler/bakirkoy-yuce-tarla-cad-makkas" className="font-semibold text-gold hover:underline">
              Yüce Tarla Cad. Makkas
            </Link>{" "}
            binamız da tamamlanarak hak sahiplerine teslim edildi. İstanbul genelindeki çalışmalarımız için{" "}
            <Link href="/kentsel-donusum-istanbul" className="font-semibold text-gold hover:underline">
              Kentsel Dönüşüm İstanbul
            </Link>{" "}
            sayfamıza bakabilirsiniz. Bölgedeki mahalleler, resmi başvurular ve devlet destekleri hakkında daha
            ayrıntılı bilgi için{" "}
            <Link href="/bakirkoy-kentsel-donusum-rehberi" className="font-semibold text-gold hover:underline">
              Bakırköy Kentsel Dönüşüm Rehberi
            </Link>
            &apos;mize göz atabilirsiniz.
          </p>

          <h3 className="pt-2 font-semibold text-ink">Bakırköy kentsel dönüşüm firmaları arasında neden biz?</h3>
          <p>
            Her sözleşmeyi riskli yapı mevzuatına uyumlu hazırlıyor, teslim tarihini sözleşmeyle güvence altına
            alıyoruz. Şeffaf bir inşaat takvimiyle çalışıyor, her aşamada sizi bilgilendiriyoruz. Aynı bölgede yaşayıp
            çalışan bir aile şirketi olarak, her binayı içinde yaşayacak bir aile için inşa ediyoruz. Firmamızın
            hikayesini{" "}
            <Link href="/hakkimizda" className="font-semibold text-gold hover:underline">
              Hakkımızda
            </Link>{" "}
            sayfasında okuyabilirsiniz. Binanız için ücretsiz keşif planlamak isterseniz{" "}
            <Link href="/iletisim" className="font-semibold text-gold hover:underline">
              İletişim
            </Link>{" "}
            sayfamızdan telefon, WhatsApp veya e-posta ile bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="mt-12 divide-y divide-black/8 rounded-3xl bg-white px-6 shadow-sm md:px-8">
          {BAKIRKOY_FAQ.map((item) => (
            <div key={item.question} className="py-5">
              <h3 className="font-semibold text-ink">{item.question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-inkMuted">{item.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href="/iletisim">Ücretsiz Keşif Talebi</Button>
          <Link
            href="/binam-riskli-mi"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
          >
            Binam riskli mi? Teste başlayın <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
