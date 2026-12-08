// "Binam riskli mi?" ön değerlendirme testi.
// Soruları, seçenekleri ve puanları buradan değiştirebilirsiniz.
// Bu bir resmi tespit DEĞİLDİR — yalnızca ziyaretçiyi yönlendirmek içindir.

export interface QuizOption {
  label: string;
  /** Risk puanı — yüksek = daha riskli. */
  points: number;
  /** true ise sonuç en az "Yüksek dikkat" olur (tek başına ciddi bir işaret). */
  critical?: boolean;
  /** true ise sonuç en az "Orta dikkat" olur. */
  atLeastMedium?: boolean;
  /** Sonuç ekranında "Neden?" listesinde gösterilecek açıklama. */
  note?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  hint?: string;
  /** WhatsApp/e-posta özetinde kullanılan kısa başlık. */
  summaryLabel: string;
  options: QuizOption[];
}

export const RISK_QUIZ: QuizQuestion[] = [
  {
    id: "riskReport",
    question: "Binanız için daha önce riskli yapı tespiti yapıldı mı?",
    summaryLabel: "Riskli yapı tespiti",
    options: [
      { label: "Hayır, yapılmadı", points: 0 },
      { label: "Yapıldı, riskli çıktı", points: 0, critical: true, note: "Binanız için riskli yapı kararı verilmiş." },
      { label: "Yapıldı, riskli çıkmadı", points: 0 },
      { label: "Bilmiyorum", points: 0 },
    ],
  },
  {
    id: "year",
    question: "Binanız hangi yıl yapıldı?",
    hint: "Tapu, ruhsat veya iskân belgesinde yazar. Emin değilseniz yaklaşık tahmin yeterli.",
    summaryLabel: "Yapım yılı",
    options: [
      { label: "2019 ve sonrası", points: 0 },
      { label: "2007 – 2018 arası", points: 1 },
      { label: "2000 – 2006 arası", points: 2 },
      {
        label: "2000 öncesi",
        points: 4,
        atLeastMedium: true,
        note: "2000 öncesi binalar, güncel deprem yönetmeliklerinden önceki kurallarla ve çoğunlukla yapı denetimi olmadan yapıldı.",
      },
      { label: "Bilmiyorum", points: 3, note: "Binanın yaşı bilinmiyor." },
    ],
  },
  {
    id: "floors",
    question: "Binanız kaç katlı? (bodrum hariç)",
    summaryLabel: "Kat sayısı",
    options: [
      { label: "1 – 3 kat", points: 0 },
      { label: "4 – 6 kat", points: 1 },
      { label: "7 kat ve üzeri", points: 2 },
    ],
  },
  {
    id: "cracks",
    question: "Binada çatlak görüyor musunuz?",
    hint: "Kolon ve kirişler, binayı taşıyan beton bölümlerdir (genelde köşelerde ve tavan altında).",
    summaryLabel: "Çatlak",
    options: [
      { label: "Hayır", points: 0 },
      { label: "Sadece duvarlarda ince sıva çatlakları", points: 1 },
      {
        label: "Kolon veya kirişlerde çatlak var",
        points: 4,
        critical: true,
        note: "Taşıyıcı elemanlarda (kolon/kiriş) çatlak, ciddi bir risk işareti olabilir.",
      },
      { label: "Bilmiyorum", points: 1 },
    ],
  },
  {
    id: "rebar",
    question: "Betonda paslanmış demir görünüyor ya da beton parça parça dökülüyor mu?",
    hint: "Genelde bodrum, merdiven altı, balkon altı veya otopark tavanında görülür.",
    summaryLabel: "Paslı demir / dökülen beton",
    options: [
      { label: "Hayır", points: 0 },
      {
        label: "Evet",
        points: 4,
        critical: true,
        note: "Paslanmış demir ve dökülen beton, taşıyıcı sistemin zayıfladığını gösterebilir.",
      },
      { label: "Bilmiyorum", points: 1 },
    ],
  },
  {
    id: "columns",
    question: "Zemin katta veya dükkânlarda kolon kesildi ya da duvar kaldırıldı mı?",
    hint: "Örneğin dükkânı genişletmek için yapılan tadilatlar.",
    summaryLabel: "Kolon kesme / duvar kaldırma",
    options: [
      { label: "Hayır", points: 0 },
      {
        label: "Evet",
        points: 4,
        critical: true,
        note: "Kolon kesmek veya taşıyıcı duvar kaldırmak, binanın deprem dayanımını ciddi şekilde azaltır.",
      },
      { label: "Bilmiyorum", points: 1 },
    ],
  },
  {
    id: "moisture",
    question: "Bodrum katta nem veya su birikmesi oluyor mu?",
    summaryLabel: "Bodrumda nem/su",
    options: [
      { label: "Hayır", points: 0 },
      { label: "Ara sıra", points: 1 },
      { label: "Sürekli", points: 2, note: "Sürekli nem, zamanla betondaki demirlerin paslanmasına yol açar." },
      { label: "Bodrum yok", points: 0 },
    ],
  },
  {
    id: "permit",
    question: "Binanın ruhsatı ve iskânı var mı?",
    summaryLabel: "Ruhsat / iskân",
    options: [
      { label: "İkisi de var", points: 0 },
      { label: "Sadece ruhsat var", points: 1 },
      {
        label: "Yok ya da sonradan kaçak kat eklendi",
        points: 3,
        atLeastMedium: true,
        note: "Ruhsatsız yapılar veya sonradan eklenen katlar, binanın taşıma kapasitesini aşabilir.",
      },
      { label: "Bilmiyorum", points: 1 },
    ],
  },
  {
    id: "ground",
    question: "Bina dere yatağı, dolgu alanı veya denize çok yakın bir yerde mi?",
    summaryLabel: "Zemin / konum",
    options: [
      { label: "Hayır", points: 0 },
      { label: "Evet", points: 2, note: "Dolgu veya yumuşak zeminler deprem etkisini artırabilir." },
      { label: "Bilmiyorum", points: 1 },
    ],
  },
];

export type RiskLevel = "low" | "medium" | "high";

export const RISK_RESULTS: Record<RiskLevel, { title: string; text: string }> = {
  high: {
    title: "Yüksek dikkat",
    text: "Cevaplarınız binanızda ciddi risk işaretleri olabileceğini gösteriyor. Vakit kaybetmeden riskli yapı tespiti yaptırmanızı öneririz. Ücretsiz keşifle süreci sizin adınıza başlatabiliriz.",
  },
  medium: {
    title: "Orta dikkat",
    text: "Binanızda dikkat edilmesi gereken bazı noktalar var. Kesin sonucu yalnızca riskli yapı tespiti verir; ücretsiz keşifte binanızı birlikte değerlendirelim.",
  },
  low: {
    title: "Düşük dikkat",
    text: "Verdiğiniz cevaplarda belirgin bir risk işareti görünmüyor. Yine de binanın gerçek durumu yalnızca yerinde yapılacak teknik inceleme ile anlaşılabilir.",
  },
};

/** answers[i] = seçilen seçeneğin indeksi (RISK_QUIZ[i].options içinde). */
export function scoreRiskQuiz(answers: number[]) {
  let points = 0;
  let critical = false;
  let atLeastMedium = false;
  const notes: string[] = [];

  RISK_QUIZ.forEach((q, i) => {
    const option = q.options[answers[i] ?? -1];
    if (!option) return;
    points += option.points;
    critical ||= Boolean(option.critical);
    atLeastMedium ||= Boolean(option.atLeastMedium);
    if (option.note) notes.push(option.note);
  });

  let level: RiskLevel = points >= 10 ? "high" : points >= 5 ? "medium" : "low";
  if (critical) level = "high";
  else if (atLeastMedium && level === "low") level = "medium";

  return { level, points, notes };
}
