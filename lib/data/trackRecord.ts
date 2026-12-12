/**
 * Firmanın son 10 yıldaki taahhüt listesi (Hacıosmanoğlu Emlak Geliştirme İnş. Tic. Ltd. Şti.).
 * Biten işler iskan tarihine göre, devam edenler ruhsat durumuna göre.
 */
export interface CompletedWork {
  neighborhood: string;
  parcel: string;
  district: string;
  /** İskan tarihi, GG.AA.YYYY */
  occupancyDate: string;
}

export interface OngoingWork {
  neighborhood: string;
  parcel: string;
  district: string;
  status: string;
}

export const COMPLETED_WORKS: CompletedWork[] = [
  { neighborhood: "Hürriyet Mah.", parcel: "3466 Ada 6 Parsel", district: "Bağcılar", occupancyDate: "06.01.2017" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "695 Ada 10 Parsel", district: "Bakırköy", occupancyDate: "27.11.2017" },
  { neighborhood: "Kartaltepe Mah.", parcel: "936 Ada 79 Parsel", district: "Bakırköy", occupancyDate: "25.11.2020" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "696 Ada 2 Parsel", district: "Bakırköy", occupancyDate: "17.12.2021" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "451 Ada 6 Parsel", district: "Bakırköy", occupancyDate: "08.06.2023" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "151 Ada 14 Parsel", district: "Bakırköy", occupancyDate: "12.01.2024" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "624 Ada 1 Parsel", district: "Bakırköy", occupancyDate: "27.03.2024" },
  { neighborhood: "Kartaltepe Mah.", parcel: "544 Ada 6 Parsel", district: "Bakırköy", occupancyDate: "14.06.2024" },
  { neighborhood: "Güneşli Mah.", parcel: "3164 Ada 24 Parsel", district: "Bağcılar", occupancyDate: "26.09.2024" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "451 Ada 26 Parsel", district: "Bakırköy", occupancyDate: "17.01.2025" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "695 Ada 6 Parsel", district: "Bakırköy", occupancyDate: "10.12.2025" },
  { neighborhood: "Güneşli Mah.", parcel: "734 Parsel", district: "Bağcılar", occupancyDate: "31.07.2026" },
  { neighborhood: "Zuhuratbaba Mah.", parcel: "447 Ada 4 Parsel", district: "Bakırköy", occupancyDate: "28.09.2026" },
];

export const ONGOING_WORKS: OngoingWork[] = [
  {
    neighborhood: "Kartaltepe Mah.",
    parcel: "936 Ada 182 Parsel",
    district: "Bakırköy",
    status: "Ruhsat alındı (03.12.2026)",
  },
  {
    neighborhood: "Zuhuratbaba Mah.",
    parcel: "865 Ada 47 Parsel",
    district: "Bakırköy",
    status: "Ruhsat işlemleri devam ediyor",
  },
  {
    neighborhood: "Zuhuratbaba Mah.",
    parcel: "151 Ada 21 Parsel",
    district: "Bakırköy",
    status: "Ruhsat işlemleri devam ediyor",
  },
  {
    neighborhood: "Zuhuratbaba Mah.",
    parcel: "448 Ada 15 Parsel",
    district: "Bakırköy",
    status: "Ruhsat işlemleri devam ediyor",
  },
  {
    neighborhood: "Kartaltepe Mah.",
    parcel: "145 Ada 22 Parsel",
    district: "Bakırköy",
    status: "Ruhsat işlemleri devam ediyor",
  },
];
