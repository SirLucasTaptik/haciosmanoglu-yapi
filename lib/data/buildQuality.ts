/**
 * "Yapı Kalitemiz" sayfasının teknik içeriği.
 * Yalnızca firmanın verdiği şartname bilgileri kullanılır; "veya" ile ayrılan markalar alternatiftir.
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
    detail: "Dış duvarlarda 13,5 cm tuğla veya Ytong duvar.",
  },
  {
    figure: "8,5 cm",
    label: "İç bölme duvarlar",
    detail: "Daire içi bölme duvarlarda 8,5 cm tuğla.",
  },
];

export const STRUCTURAL_WATERPROOFING: SpecItem[] = [
  { label: "Temel ve bodrum perde duvarları", value: "Membran esaslı su yalıtımı" },
  { label: "Beton perde duvarlar", value: "Yalıtımı koruyan ilave koruma levhaları" },
];

export const QUALITY_SECTIONS: QualitySection[] = [
  {
    id: "cephe-ve-yalitim",
    nav: "Cephe ve yalıtım",
    eyebrow: "Dış cephe ve yalıtım",
    title: "Dışarıdan Koruma, İçeride Konfor.",
    intro:
      "Cephe, binanın hem yüzü hem de dış etkenlere karşı kalkanıdır. Cephe kaplaması her projenin mimari tasarımına göre değişebilir; ısı yalıtımı ise her projede yapının temel unsurlarından biri olarak ele alınır.",
    image: {
      src: "/projects/mine-apt.jpg",
      alt: "Hacıosmanoğlu Yapı Mine Apt. dış cephe kaplaması ve cephe aydınlatması, Bakırköy",
    },
    groups: [
      {
        title: "Isı yalıtımı ve cephe",
        items: [
          { label: "Isı yalıtımı", value: "Taşyünü ısı yalıtımı" },
          { label: "Cephe kaplaması", value: "Mimari tasarıma göre seramik ve kompozit cephe kaplamaları" },
          { label: "Dış cephe", value: "Dış cephe yalıtımı ve cephe boyası uygulamaları" },
        ],
      },
      {
        title: "Çatı yalıtımı",
        items: [
          { label: "Yalıtım", value: "10 cm taşyünü" },
          { label: "Levha", value: "15 mm OSB" },
          { label: "Nem bariyeri", brands: ["Tyvek"] },
          { label: "Kiremit", brands: ["Kılıçoğlu"] },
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
      "Pencereler, evin ısı ve ses konforunu doğrudan etkileyen yapı elemanlarıdır. Profil, donanım ve cam seçiminde sektörün tanınmış markalarını tercih ediyoruz.",
    groups: [
      {
        title: "Pencere sistemi",
        items: [
          {
            label: "Pencere profili",
            value: "Pencerenin taşıyıcı çerçevesini oluşturan PVC profil sistemi",
            brands: ["REHAU Euro-Design 70", "Winsa"],
            alternatives: true,
          },
          {
            label: "Pencere donanımı",
            value: "Açma, kapama ve kilitleme mekanizmaları",
            brands: ["Roto", "GU"],
            alternatives: true,
          },
          { label: "Cam", value: "Pencerelerde kullanılan cam ürünü", brands: ["Şişecam Konfor"] },
        ],
      },
    ],
  },
  {
    id: "zemin-ve-seramik",
    nav: "Zemin ve seramik",
    eyebrow: "Zemin kaplamaları ve seramik",
    title: "Her Alanda Özenli Malzeme Seçimi.",
    intro:
      "Zemin ve duvar kaplamaları, her gün dokunduğunuz yüzeylerdir. Seramik ve parke seçiminde dayanıklılığı ve uzun ömürlü kullanımı öncelikli tutuyoruz.",
    groups: [
      {
        title: "Seramik",
        items: [{ label: "Seramik markaları", brands: ["Çanakkale Seramik", "Kütahya Seramik"], alternatives: true }],
      },
      {
        title: "Parke ve süpürgelik",
        items: [
          { label: "Laminat parke", value: "10 mm laminat parke", brands: ["Çamsan", "AGT Terra"], alternatives: true },
          { label: "Süpürgelik", value: "6 cm süpürgelik" },
        ],
      },
    ],
  },
  {
    id: "banyo",
    nav: "Banyo",
    eyebrow: "Banyo ve vitrifiye",
    title: "Fonksiyonel Tasarım, Kaliteli Donanım.",
    intro:
      "Banyoda kalite, yıllarca sorunsuz kullanım demektir. Vitrifiye, gömme rezervuar ve bataryalarda güvenilir markalarla çalışıyoruz.",
    groups: [
      {
        title: "Banyo donanımı",
        items: [
          { label: "Vitrifiye", brands: ["VitrA", "Serel"], alternatives: true },
          { label: "Gömme rezervuar", brands: ["Geberit"] },
          { label: "Banyo bataryaları", brands: ["Artema", "ECA"], alternatives: true },
        ],
      },
    ],
  },
  {
    id: "mutfak",
    nav: "Mutfak",
    eyebrow: "Mutfak ve dolap sistemleri",
    title: "Günlük Yaşamın Her Detayında Kalite.",
    intro:
      "Mutfak, evin en çok kullanılan alanıdır. Dolap gövdesinden menteşesine, tezgâhından ankastre cihazlarına kadar her parçayı günlük kullanımın yüküne göre seçiyoruz.",
    groups: [
      {
        title: "Dolap ve tezgâh",
        items: [
          { label: "Dolap gövdesi ve kapaklar", value: "MDF" },
          { label: "Kapak yüzeyi", value: "Lake veya akrilik" },
          {
            label: "Menteşe ve çekmece mekanizmaları",
            value: "Yavaş kapanan (soft-close) mekanizmalar",
            brands: ["Blum"],
          },
          { label: "Tezgâh", value: "Granit veya Çimstone" },
        ],
      },
      {
        title: "Batarya ve ankastre",
        items: [
          { label: "Mutfak bataryası", brands: ["Artema", "ECA", "Serel"], alternatives: true },
          { label: "Ankastre cihazlar", brands: ["Siemens", "Beko", "Arçelik"], alternatives: true },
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
      "Elektrik tesisatı ve güvenlik sistemleri, görünmese de her gün güvendiğiniz altyapıdır. Tesisatta topraklamadan fiber altyapıya, bina güvenliğinde kamera kaydından kesintisiz güç kaynağına kadar her detayı planlıyoruz.",
    groups: [
      {
        title: "Elektrik altyapısı",
        items: [
          { label: "Anahtar ve prizler", brands: ["Viko"] },
          { label: "Elektrik kabloları", brands: ["Hes", "Öznur"], alternatives: true },
          { label: "Topraklama", value: "Topraklı prizler ve bakır topraklama altyapısı" },
          { label: "İnternet", value: "Fiber internet altyapısı" },
        ],
      },
      {
        title: "Bina güvenliği",
        items: [
          { label: "Giriş", value: "Görüntülü diyafon ve şifreli giriş sistemi" },
          { label: "Kamera sistemi", value: "8 kameralı bina güvenlik sistemi" },
          { label: "Kayıt", value: "Full HD, gece görüşlü kameralar ve 30 günlük kayıt" },
          { label: "Kesintisiz güç", value: "UPS altyapısı" },
        ],
      },
    ],
  },
  {
    id: "isitma-ve-mekanik",
    nav: "Isıtma ve mekanik",
    eyebrow: "Isıtma ve mekanik tesisat",
    title: "Dört Mevsim Yaşam Konforu.",
    intro:
      "Isıtma, soğutma ve su tesisatı, evin her mevsim konforlu olmasını sağlar. Kombi, radyatör, klima ve su sistemlerinde verimli ve tanınmış çözümleri tercih ediyoruz.",
    groups: [
      {
        title: "Isıtma ve soğutma",
        items: [
          { label: "Kombi", value: "Yoğuşmalı kombi", brands: ["Baymak", "Demirdöküm"], alternatives: true },
          { label: "Radyatör", brands: ["Demirdöküm", "Termo"], alternatives: true },
          { label: "Klima", value: "Salonlarda 18.000 BTU inverter klima" },
        ],
      },
      {
        title: "Su sistemi",
        items: [
          { label: "Su deposu", value: "10 tonluk paslanmaz çelik su deposu" },
          { label: "Basınçlandırma", value: "Hidrofor (booster pompa) sistemi" },
        ],
      },
    ],
  },
  {
    id: "cati-ve-ortak-alanlar",
    nav: "Çatı ve ortak alanlar",
    eyebrow: "Çatı ve ortak alanlar",
    title: "Görünmeyen Detaylarda da Aynı Özen.",
    intro:
      "Çatı ve ortak alanlar, binanın uzun ömürlü olmasında en az daireler kadar önemlidir. Çatının taşıyıcı sisteminden yağmur suyunun tahliyesine ve asansörlere kadar aynı özeni gösteriyoruz.",
    note: "Asansör markası her proje için ayrıca belirlenir.",
    groups: [
      {
        title: "Çatı",
        items: [
          { label: "Çatı konstrüksiyonu", value: "Çelik çatı" },
          { label: "Yalıtım", value: "Taşyünü yalıtım, OSB levha ve Tyvek nem bariyeri" },
          { label: "Kiremit", brands: ["Kılıçoğlu"] },
        ],
      },
      {
        title: "Drenaj ve asansör",
        items: [
          { label: "Yağmur suyu", value: "Gizli yağmur suyu drenajı" },
          { label: "Çatı drenajı", value: "CTP çatı drenaj sistemi" },
          {
            label: "Asansör",
            value: "Projeye göre belirlenen markalar",
            brands: ["KONE", "OTIS"],
            alternatives: true,
          },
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
  { name: "VitrA", category: "Vitrifiye", url: "https://www.vitra.com.tr" },
  { name: "Serel", category: "Vitrifiye ve batarya", url: "https://www.serel.com.tr" },
  { name: "Geberit", category: "Gömme rezervuar", url: "https://www.geberit.com.tr" },
  { name: "Artema", category: "Batarya", url: "https://www.artema.com.tr" },
  { name: "ECA", category: "Batarya", url: "https://www.eca.com.tr" },
  { name: "Blum", category: "Mutfak mekanizmaları", url: "https://www.blum.com/tr/tr" },
  { name: "Çimstone", category: "Tezgâh", url: "https://www.cimstone.com.tr" },
  { name: "Siemens", category: "Ankastre", url: "https://www.siemens-home.bsh-group.com/tr" },
  { name: "Beko", category: "Ankastre", url: "https://www.beko.com.tr" },
  { name: "Arçelik", category: "Ankastre", url: "https://www.arcelik.com.tr" },
  { name: "Viko", category: "Anahtar ve priz", url: "https://viko.panasonic.com" },
  { name: "Hes", category: "Elektrik kablosu", url: "https://www.hes.com.tr" },
  { name: "Öznur", category: "Elektrik kablosu", url: "https://www.oznurkablo.com.tr" },
  { name: "Kılıçoğlu", category: "Kiremit" },
  { name: "Baymak", category: "Kombi", url: "https://www.baymak.com.tr" },
  { name: "Demirdöküm", category: "Kombi ve radyatör", url: "https://www.demirdokum.com.tr" },
  { name: "KONE", category: "Asansör", url: "https://www.kone.com.tr" },
  { name: "OTIS", category: "Asansör", url: "https://www.otis.com/tr/tr" },
];
