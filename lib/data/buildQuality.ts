/**
 * "Yapı Kalitemiz" sayfasının teknik içeriği — firmanın kat karşılığı sözleşmelerindeki teknik şartname maddelerine dayanır.
 * Birden fazla marka yazılan kalemler seçeneklerdir: projeye göre değişir, genellikle bunlardan biri kullanılır;
 * özel talepler anlaşmaya bağlı olarak uygulanabilir.
 */

export interface SpecItem {
  /** Kalem adı, ör. "Pencere profili" */
  label: string;
  /** Açıklama / ölçü */
  value?: string;
  /** Marka(lar). `alternatives` true ise "veya" ile ayrılır. */
  brands?: string[];
  alternatives?: boolean;
}

export interface SpecGroup {
  title: string;
  items: SpecItem[];
}

export interface QualitySection {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  intro: string;
  note?: string;
  image?: { src: string; alt: string };
  groups: SpecGroup[];
}

export const OPTIONS_NOTE =
  "Birden fazla marka yazılan kalemler seçeneklerdir. Hangisinin kullanılacağı projeye göre değişir; genellikle bu markalardan biri kullanılır. Kat maliklerinin özel talepleri olursa, anlaşmaya bağlı olarak farklı uygulamalar da yapılabilir.";

export const STRUCTURAL_FIGURES = [
  {
    figure: "C35",
    label: "Beton sınıfı yaklaşımımız",
    detail:
      "En az C35 sınıfı beton tercih ediyoruz; kesin beton sınıfı her projede statik proje ve mühendislik gereksinimlerine göre belirlenir.",
  },
  {
    figure: "13,5 cm",
    label: "Dış duvarlar",
    detail: "Dış duvarlarda 13,5 cm tuğla (Kilsan, Tuğlacılar gibi markalar) veya Ytong.",
  },
  {
    figure: "8,5 cm",
    label: "İç duvarlar",
    detail: "Daire içi duvarlarda 8,5 cm tuğla.",
  },
];

export const STRUCTURAL_WATERPROOFING: SpecItem[] = [
  { label: "Temel ve bodrum perdeleri", value: "Membran ile su yalıtımı; bina suya ve rutubete karşı korunur" },
  { label: "Perde betonları", value: "Yalıtımın üzerine ilave koruma levhası" },
];

export const QUALITY_SECTIONS: QualitySection[] = [
  {
    id: "cephe-ve-yalitim",
    nav: "Cephe ve yalıtım",
    eyebrow: "Dış cephe ve yalıtım",
    title: "Dışarıdan Koruma, İçeride Konfor.",
    intro:
      "Cephe, binanın hem yüzü hem de dış etkenlere karşı kalkanıdır. Cephe tasarımı her binada kat maliklerinin temsil heyetinin onayına sunulur; ısı yalıtımı ise her projede yapının temel unsurlarından biridir.",
    image: {
      src: "/projects/mine-apt.jpg",
      alt: "Hacıosmanoğlu Yapı Mine Apt. dış cephe kaplaması ve cephe aydınlatması, Bakırköy",
    },
    groups: [
      {
        title: "Isı yalıtımı ve cephe",
        items: [
          { label: "Isı yalıtımı", value: "Tuğla üzerine sıva, ardından taşyünü ısı yalıtımı" },
          { label: "Cephe tasarımı", value: "Binanın temsil heyetinin onayına sunulur" },
          {
            label: "Cephe kaplaması",
            value: "Onaylanan tasarıma göre kompozit ve seramik giydirme cephe malzemelerinin kombinasyonu",
          },
          {
            label: "Yan ve arka cepheler",
            value: "Giydirme yan cephelerde 4,00–5,00 m'ye kadar; kalan yüzeylerde mantolama ve dış cephe boyası",
          },
        ],
      },
    ],
  },
  {
    id: "pencere-ve-cam",
    nav: "Pencere ve cam",
    eyebrow: "Pencere ve cam sistemleri",
    title: "Detaylarda Yüksek Standart.",
    intro:
      "Pencereler, evin ısı ve ses konforunu doğrudan etkileyen yapı elemanlarıdır. Pencere ve balkon kapılarında profil, mekanizma ve cam için tanınmış markalar arasından seçim yapıyoruz.",
    groups: [
      {
        title: "Pencere ve balkon kapıları",
        items: [
          {
            label: "Doğrama",
            value: "Pencere ve balkon kapıları",
            brands: ["REHAU Euro-Design 70", "Winsa"],
            alternatives: true,
          },
          { label: "Mekanizma ve kollar", brands: ["Roto", "GU"], alternatives: true },
          { label: "Fransız balkonlar", value: "Yere kadar olan Fransız balkonlarda kayar mekanizma" },
          { label: "Cam", brands: ["Şişecam Konfor"] },
        ],
      },
    ],
  },
  {
    id: "zemin-duvar-tavan",
    nav: "Zemin, duvar ve tavan",
    eyebrow: "Zemin, duvar ve tavan",
    title: "Her Alanda Özenli Malzeme Seçimi.",
    intro:
      "Zemin ve duvarlar, her gün dokunduğunuz yüzeylerdir. Islak hacimlerde 1. sınıf seramik, yaşam alanlarında laminat parke, duvar ve tavanlarda alçı ve boya uyguluyoruz.",
    groups: [
      {
        title: "Zemin",
        items: [
          {
            label: "Antre, koridor, banyo, mutfak ve balkonlar",
            value: "1. sınıf seramik",
            brands: ["Çanakkale Seramik", "Kütahya Seramik"],
            alternatives: true,
          },
          {
            label: "Salon ve odalar",
            value: "10 mm laminat parke",
            brands: ["Çamsan", "AGT Terra"],
            alternatives: true,
          },
          { label: "Süpürgelik", value: "Tüm dairede 6 cm yüksekliğinde süpürgelik" },
        ],
      },
      {
        title: "Duvar ve tavan",
        items: [
          {
            label: "Kuru alanlar",
            value: "Kaba alçı ve saten alçı üzerine boya",
            brands: ["Filli Boya", "Marshall", "Permolit"],
            alternatives: true,
          },
          { label: "Banyolar", value: "Kaba sıva ardından seramik" },
          { label: "Komşu daire duvarları", value: "Ses yalıtımı" },
        ],
      },
    ],
  },
  {
    id: "banyo",
    nav: "Banyo",
    eyebrow: "Banyo ve WC",
    title: "Fonksiyonel Tasarım, Kaliteli Donanım.",
    intro:
      "Banyoda kalite, yıllarca sorunsuz kullanım demektir. Seramik, gömme rezervuar ve armatürlerde güvenilir markalarla çalışıyoruz.",
    groups: [
      {
        title: "Banyo donanımı",
        items: [
          {
            label: "Seramik",
            value: "1. sınıf seramik",
            brands: ["Çanakkale Seramik", "Kütahya Seramik"],
            alternatives: true,
          },
          {
            label: "Gömme rezervuar",
            value: "Asma klozet ile",
            brands: ["VitrA", "Serel", "Geberit"],
            alternatives: true,
          },
          { label: "Lavabo ve duş armatürleri", brands: ["Artema", "ECA", "Serel"], alternatives: true },
        ],
      },
    ],
  },
  {
    id: "mutfak",
    nav: "Mutfak",
    eyebrow: "Mutfak",
    title: "Günlük Yaşamın Her Detayında Kalite.",
    intro:
      "Mutfak, evin en çok kullanılan alanıdır. Dolap gövdesinden menteşesine, tezgâhından ankastre cihazlarına kadar her parçayı günlük kullanıma göre seçiyoruz.",
    groups: [
      {
        title: "Dolap ve tezgâh",
        items: [
          { label: "Dolap gövdesi ve kapaklar", value: "MDF, lake veya akrilik kaplama" },
          { label: "Menteşe ve çekmeceler", value: "Frenli menteşe ve çekmece mekanizmaları", brands: ["Blum"] },
          { label: "Tezgâh", value: "Granit veya Çimstone" },
          {
            label: "Tezgâh arası",
            value: "Seramik",
            brands: ["Çanakkale Seramik", "Kütahya Seramik"],
            alternatives: true,
          },
        ],
      },
      {
        title: "Batarya, evye ve ankastre",
        items: [
          { label: "Mutfak bataryası", brands: ["Artema", "ECA", "Serel"], alternatives: true },
          { label: "Evye", value: "Çelik mutfak evyesi", brands: ["Teka"] },
          { label: "Ocak, fırın ve davlumbaz", value: "Ankastre set", brands: ["Siemens", "Beko"], alternatives: true },
        ],
      },
    ],
  },
  {
    id: "kapilar-ve-giris",
    nav: "Kapılar ve giriş",
    eyebrow: "Bina girişi ve kapılar",
    title: "İlk Adımdan İtibaren Özen.",
    intro:
      "Bina girişi ve kapılar, binayla kurulan ilk temastır. Girişi cephe tasarımıyla uyumlu, daire kapılarını ise güvenli ve uzun ömürlü olacak şekilde planlıyoruz.",
    groups: [
      {
        title: "Bina girişi",
        items: [
          { label: "Bina giriş kapısı", value: "Onaylanan dış cephe tasarımına uygun çelik kapı" },
          { label: "Giriş holü", value: "Konsepte uygun mermer kaplama" },
          { label: "Posta kutusu", value: "Girişte uygun görülen yerde" },
        ],
      },
      {
        title: "Daire kapıları",
        items: [
          { label: "Daire giriş kapısı", value: "Özel üretim çelik kapı", brands: ["Kale kilit"] },
          {
            label: "İç kapılar",
            value: "Lake boyalı mobilya kapı; mutfakta camlı kapı, salonda camlı çift kapı",
          },
          { label: "Portmanto", value: "Projede uygun yer varsa daire girişine aynalı portmanto" },
        ],
      },
    ],
  },
  {
    id: "elektrik-ve-guvenlik",
    nav: "Elektrik ve güvenlik",
    eyebrow: "Elektrik ve güvenlik",
    title: "Güvenli ve Kesintisiz Yaşam İçin.",
    intro:
      "Elektrik tesisatı ve güvenlik sistemleri, görünmese de her gün güvendiğiniz altyapıdır. Topraklamadan fiber altyapıya, kamera kaydından kesintisiz güç kaynağına kadar her detayı planlıyoruz.",
    groups: [
      {
        title: "Elektrik tesisatı",
        items: [
          { label: "Anahtar ve prizler", brands: ["Viko"] },
          { label: "Elektrik kabloları", brands: ["Hes", "Öznur"], alternatives: true },
          { label: "Otomatik sigortalar", brands: ["Siemens"] },
          {
            label: "Topraklama",
            value: "Topraklı tesisat; topraklama kabloları temelde toprağa gömülen bakır çubuklara bağlanır",
          },
          {
            label: "Prizler",
            value: "Tüm prizler topraklı; her odada en az 2, mutfakta en az 4 priz",
          },
          {
            label: "Anten, TV ve telefon",
            value: "Çatıda Türksat anten tesisatı; salon ve mutfağa TV ve telefon hattı",
          },
          { label: "İnternet", value: "Fiber kablo için boru ve elektrik altyapısı" },
        ],
      },
      {
        title: "Bina güvenliği ve ortak alanlar",
        items: [
          { label: "Giriş", value: "Her daire için şifreli zil, kapı otomatiği ve görüntülü diyafon" },
          { label: "Kamera sistemi", value: "8 kamera: bina çevresinde 4, girişte 2, otoparkta 2" },
          { label: "Kayıt", value: "Full HD, gece görüşlü, 24 saat çalışan ve 30 gün kayıt tutan sistem" },
          {
            label: "UPS (kesintisiz güç)",
            value:
              "Acil çıkışları, kat sahanlıklarını ve kameraları besler; asansörü en yakın kata taşıyacak kapasitede",
          },
          { label: "Ortak alan aydınlatması", value: "Giriş, kat sahanlıkları ve merdivenlerde fotoselli aydınlatma" },
        ],
      },
    ],
  },
  {
    id: "isitma-ve-mekanik",
    nav: "Isıtma ve mekanik",
    eyebrow: "Mekanik tesisat",
    title: "Dört Mevsim Yaşam Konforu.",
    intro:
      "Isıtma, soğutma ve su tesisatı, evin her mevsim konforlu olmasını sağlar. Kombi, radyatör, klima ve su sistemlerinde tanınmış markalar arasından seçim yapıyoruz.",
    groups: [
      {
        title: "Isıtma ve soğutma",
        items: [
          {
            label: "Kombi",
            value: "Her daireye yeterli kapasitede yoğuşmalı kombi",
            brands: ["Baymak", "Demirdöküm"],
            alternatives: true,
          },
          { label: "Radyatör", brands: ["Demirdöküm", "Termo"], alternatives: true },
          {
            label: "Klima",
            value: "Her dairenin salonuna 18.000 BTU inverter klima",
            brands: ["Baymak", "Demirdöküm"],
            alternatives: true,
          },
        ],
      },
      {
        title: "Su sistemi",
        items: [
          { label: "Su deposu", value: "10 ton kapasiteli paslanmaz çelik su deposu" },
          { label: "Hidrofor", value: "Suyu katlara basmak için yeterli kapasitede hidrofor" },
        ],
      },
    ],
  },
  {
    id: "cati-ve-asansor",
    nav: "Çatı ve asansör",
    eyebrow: "Çatı ve asansör",
    title: "Görünmeyen Detaylarda da Aynı Özen.",
    intro:
      "Çatı ve asansör, binanın uzun ömürlü olmasında en az daireler kadar önemlidir. Çatının taşıyıcı sisteminden yağmur suyunun tahliyesine ve asansöre kadar aynı özeni gösteriyoruz.",
    groups: [
      {
        title: "Çatı",
        items: [
          { label: "Çatı konstrüksiyonu", value: "Çelik konstrüksiyon" },
          { label: "Yalıtım", value: "10 cm taşyünü üzerine 15 mm OSB ve Tyvek nem bariyeri" },
          { label: "Kiremit", brands: ["Kılıçoğlu"] },
          { label: "Yağmur suyu", value: "Gizli dere; çatı dereleri CTP malzemeden" },
          { label: "Çatı araları", value: "Çatı katı dairelerinin yanındaki çatı araları aydınlatılır" },
        ],
      },
      {
        title: "Asansör",
        items: [
          {
            label: "Asansör",
            value: "Projesine uygun olarak aşağıdaki markalardan biri",
            brands: ["GM", "Ersan", "Dore", "OTIS", "Truva", "KONE"],
            alternatives: true,
          },
          { label: "Servis", value: "Asansörler bodrum kata kadar servis verir" },
        ],
      },
    ],
  },
];

/** Marka vitrini: ad + kullanım alanı. Aynı alandaki markalar birbirinin alternatifidir. */
export const BRAND_SHOWCASE: { name: string; category: string; url?: string }[] = [
  { name: "REHAU", category: "Pencere profili", url: "https://www.rehau.com/tr-tr" },
  { name: "Winsa", category: "Pencere profili" },
  { name: "Şişecam", category: "Cam", url: "https://www.sisecam.com.tr" },
  { name: "Çanakkale Seramik", category: "Seramik", url: "https://www.canakkaleseramik.com" },
  { name: "Kütahya Seramik", category: "Seramik", url: "https://www.kutahyaseramik.com.tr" },
  { name: "Çamsan", category: "Laminat parke", url: "https://www.camsan.com.tr" },
  { name: "AGT", category: "Laminat parke", url: "https://www.agt.com.tr" },
  { name: "Filli Boya", category: "Boya", url: "https://www.filliboya.com" },
  { name: "Marshall", category: "Boya" },
  { name: "VitrA", category: "Vitrifiye", url: "https://www.vitra.com.tr" },
  { name: "Serel", category: "Vitrifiye ve armatür", url: "https://www.serel.com.tr" },
  { name: "Geberit", category: "Gömme rezervuar", url: "https://www.geberit.com.tr" },
  { name: "Artema", category: "Armatür", url: "https://www.artema.com.tr" },
  { name: "ECA", category: "Armatür", url: "https://www.eca.com.tr" },
  { name: "Blum", category: "Mutfak mekanizmaları", url: "https://www.blum.com/tr/tr" },
  { name: "Çimstone", category: "Tezgâh", url: "https://www.cimstone.com.tr" },
  { name: "Teka", category: "Evye" },
  { name: "Siemens", category: "Ankastre ve sigorta", url: "https://www.siemens-home.bsh-group.com/tr" },
  { name: "Beko", category: "Ankastre", url: "https://www.beko.com.tr" },
  { name: "Kale", category: "Kapı kilidi" },
  { name: "Viko", category: "Anahtar ve priz", url: "https://viko.panasonic.com" },
  { name: "Hes", category: "Elektrik kablosu", url: "https://www.hes.com.tr" },
  { name: "Öznur", category: "Elektrik kablosu", url: "https://www.oznurkablo.com.tr" },
  { name: "Baymak", category: "Kombi ve klima", url: "https://www.baymak.com.tr" },
  { name: "Demirdöküm", category: "Kombi, radyatör, klima", url: "https://www.demirdokum.com.tr" },
  { name: "Termo", category: "Radyatör" },
  { name: "Kılıçoğlu", category: "Kiremit" },
  { name: "KONE", category: "Asansör", url: "https://www.kone.com.tr" },
  { name: "OTIS", category: "Asansör", url: "https://www.otis.com/tr/tr" },
  { name: "Ytong", category: "Duvar bloğu" },
];
