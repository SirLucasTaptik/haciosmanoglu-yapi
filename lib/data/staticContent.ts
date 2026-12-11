export const WHY_US = [
  {
    title: "Yasal Güvence",
    description: "Her sözleşme, riskli yapı mevzuatına tam uyumlu şekilde hazırlanır.",
  },
  {
    title: "Zamanında Teslim",
    description: "Taahhüt edilen teslim tarihine bağlı, şeffaf inşaat takvimi.",
  },
  {
    title: "Şeffaf Süreç",
    description: "Her aşamada ilerleme yüzdesi ve fotoğraflarla düzenli bilgilendirme.",
  },
  {
    title: "Deneyimli Ekip",
    description: "Bakırköy'de 40 yılı aşkın kentsel dönüşüm tecrübesi.",
  },
] as const;

export const PROCESS_STEPS = [
  { step: "01", title: "Ücretsiz Keşif", description: "Yerinde inceleme ve ön değerlendirme." },
  { step: "02", title: "Zemin Etüdü", description: "Teknik analiz ve raporlama." },
  { step: "03", title: "Anlaşma", description: "Kat karşılığı veya nakit anlaşma seçenekleri." },
  { step: "04", title: "Yıkım & Ruhsat", description: "Yasal izinler ve yıkım süreci." },
  { step: "05", title: "İnşaat", description: "Düzenli ilerleme paylaşımı ile yapım." },
  { step: "06", title: "Teslim", description: "Anahtar teslimi ve garanti belgeleri." },
] as const;

// Ana sayfadaki "Sık Sorulan Sorular" bölümü ve FAQPage yapılandırılmış verisi.
export const FAQ_ITEMS = [
  {
    question: "Binamın riskli olup olmadığını nasıl öğrenirim?",
    answer:
      'Riskli yapı tespiti, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından lisanslandırılmış kuruluşlar tarafından yapılır. Malik başvurusuyla binadan beton (karot) numuneleri alınır, rapor hazırlanır ve onay için ilgili müdürlüğe sunulur. Ücretsiz keşifte binanızı değerlendirip bu süreci sizin adınıza başlatabiliriz. Ön fikir edinmek için sitemizdeki "Binam riskli mi?" testini de kullanabilirsiniz.',
  },
  {
    question: "Kat malikleri arasında oy birliği gerekli mi?",
    answer:
      "Hayır. 6306 sayılı Kanun'da 2023 yılında yapılan değişiklikle, riskli yapılarda uygulama kararı artık maliklerin hisseleri (arsa payları) oranında salt çoğunluğuyla, yani yarıdan fazlasıyla alınabiliyor. Çoğunluk kişi sayısına göre değil, arsa paylarına göre hesaplanır. Karara katılmayan maliklerin hisseleri, kanunda öngörülen usulle satışa çıkarılabilir. Binanızın durumunu bir avukatla birlikte değerlendirmenizi öneririz.",
  },
  {
    question: "Kira yardımı alabilir miyim?",
    answer:
      "Riskli yapıdan tahliye edilen malikler ve kiracılar, şartları sağlamaları hâlinde Bakanlık tarafından sağlanan kira yardımından yararlanabilir. Tutar ve süreler dönemsel olarak belirlendiği için güncel koşulları başvuru aşamasında sizinle birlikte kontrol ediyoruz.",
  },
  {
    question: "Kat karşılığı ile nakit anlaşma arasındaki fark nedir?",
    answer:
      "Kat karşılığı modelde inşaat masraflarını firmamız üstlenir; malikler yeni binadan önceden belirlenen oranda bağımsız bölüm alır. Nakit modelde ise inşaat bedeli malikler tarafından karşılanır. Binanızın imar durumuna ve beklentilerinize göre size uygun modeli keşif sonrasında birlikte belirliyoruz.",
  },
  {
    question: "Vergi ve harç muafiyeti var mı?",
    answer:
      "Evet. 6306 sayılı Kanun kapsamında yapılan işlemlerde tapu harcı, noter harcı ve damga vergisi gibi bazı vergi ve harçlardan muafiyet uygulanır. Hangi işlemlerin kapsamda olduğunu sürecin başında ayrıntılı olarak anlatıyoruz.",
  },
  {
    question: "Süreç ne kadar sürer?",
    answer:
      "Toplam süre; binanın büyüklüğüne, maliklerin anlaşma süresine, ruhsat ve yıkım işlemlerine göre değişir. Keşif ve ön görüşmelerin ardından net bir iş takvimi hazırlıyor ve teslim tarihini sözleşmeyle güvence altına alıyoruz.",
  },
  {
    question: "İnşaat süresince nasıl bilgilendirileceğim?",
    answer:
      "Her aşamada ilerleme yüzdesini ve şantiye fotoğraflarını düzenli olarak paylaşıyoruz. Projenizin güncel durumunu sitemizdeki Projeler sayfasından da takip edebilirsiniz.",
  },
  {
    question: "Ücretsiz keşif için ne yapmalıyım?",
    answer:
      "Telefon, WhatsApp veya e-posta ile bize ulaşmanız yeterli. Ekibimiz binanızı yerinde inceler ve ön değerlendirmeyi hiçbir ücret talep etmeden yapar.",
  },
] as const;
