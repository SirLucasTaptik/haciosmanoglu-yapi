export const DEFAULT_HERO = {
  headline: "Bakırköy'ün Güvenilir Kentsel Dönüşüm Firması",
  subheadline: "Riskli yapınızı, güvenli ve değerli bir yaşam alanına dönüştürüyoruz.",
  primaryCtaLabel: "Ücretsiz Keşif Talebi",
  secondaryCtaLabel: "Devam Eden Projeler",
  // Empty → the homepage hero uses the project photos slideshow only.
  backgroundImageUrl: "",
  stats: [
    { label: "Devam Eden Proje", value: "5" },
    { label: "Tamamlanan Proje", value: "63" },
    { label: "Yıllık Tecrübe", value: "40+" },
    { label: "Memnun Aile", value: "500+" },
  ],
};

export const DEFAULT_ABOUT = {
  // Paragraflar boş satırla (\n\n) ayrılır.
  history: [
    "Hacıosmanoğlu Yapı, 1984 yılında kurucumuz İrfan Cem Hacıosmanoğlu tarafından kuruldu. Etik değerlerden ve dürüstlükten hiçbir zaman ödün vermeyen anlayışıyla attığı temeller, firmamızın bugün hâlâ üzerinde yükseldiği en sağlam zemindir.",
    "Bu köklü mirası ikinci nesilde devralan Ömer Faruk Hacıosmanoğlu, yenilikçi ve vizyoner atılımlarıyla firmayı daha da ileriye taşıdı. Modern mühendislik çözümleri, şeffaf süreç yönetimi ve kentsel dönüşümdeki güncel uygulamalarla Hacıosmanoğlu Yapı, bugün İstanbul genelinde projelerine devam ediyor.",
    "40 yılı aşkın tecrübemizle amacımız hiç değişmedi: riskli yapılarını güvenli ve değerli konutlara dönüştürmek isteyen ailelere, süreci baştan sona şeffaf ve öngörülebilir kılan güvenilir bir yol arkadaşı olmak.",
  ].join("\n\n"),
  mission:
    "Her projede güvenli yapı, adil sözleşme ve zamanında teslim ilkelerinden ödün vermeden, ailelerin evlerine güvenle dönmesini sağlamak.",
  vision: "Bakırköy ve çevresinde kentsel dönüşümün en güvenilir ve tercih edilen ismi olmak.",
  values: [
    { title: "Dürüstlük", description: "Süreç boyunca net ve doğru bilgilendirme." },
    { title: "Kalite", description: "Malzeme ve işçilikte taviz vermeyen standartlar." },
    { title: "Süreklilik", description: "Teslim sonrası da devam eden garanti desteği." },
    { title: "Aile Odaklılık", description: "Her proje, içinde yaşayacak bir aile için inşa edilir." },
  ],
};

export const DEFAULT_CONTACT = {
  companyName: "HACIOSMANOĞLU YAPI",
  phone: "0533 773 71 80",
  phoneHref: "+905337737180",
  whatsappNumber: "905337737180",
  email: "farukhaciosmanoglu@ymail.com",
  address: "Kartaltepe, İncirli Cd. No:16/1, 34158 Bakırköy/İstanbul",
  // Google işletme profili (HACIOSMANOĞLU YAPI) — konum, yol tarifi ve yorumlar
  googleProfileUrl: "https://share.google/buOqU8jojIx5H6NN9",
  instagramUrl: "https://www.instagram.com/haciosmanogluyapi/",
  facebookUrl: "https://www.facebook.com/haciosmanogluyapi/",
};
