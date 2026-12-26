import type { ProjectCardData } from "@/types/project";

/**
 * Projects defined in code — shown until (and alongside) projects entered in Sanity Studio.
 * If a Studio project uses the same slug, the Studio version wins.
 * Images live in public/projects/.
 */
function paragraph(key: string, text: string): ProjectCardData["description"][number] {
  return {
    _type: "block",
    _key: key,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  } as ProjectCardData["description"][number];
}

export const STATIC_PROJECTS: ProjectCardData[] = [
  {
    id: "static-zuhuratbaba-cad-kose",
    title: "Zuhuratbaba Cad. Dört Yol Köşesi",
    slug: "bakirkoy-zuhuratbaba-cad-dort-yol-kosesi",
    status: "ongoing",
    district: "Bakırköy",
    address: "Zuhuratbaba Cad., Bakırköy / İstanbul",
    mapsUrl: "https://maps.app.goo.gl/mFdf22QRuzspoW7u8",
    heroImageUrl: "/projects/zuhuratbaba-cad-kose.jpg",
    galleryUrls: [],
    description: [
      paragraph(
        "p1",
        "Bakırköy Zuhuratbaba Caddesi üzerinde, dört yol köşesinde yükselen projemizin inşaatı devam ediyor.",
      ),
    ],
  },
  {
    id: "static-mine-apt",
    title: "Yeni İncirli Yolu No:23 Mine Apt.",
    slug: "bakirkoy-yeni-incirli-yolu-no-23-mine-apt",
    status: "completed",
    district: "Bakırköy",
    address: "Zuhuratbaba Mah. Yeni İncirli Yolu No:23, Bakırköy / İstanbul",
    mapsUrl: "https://maps.app.goo.gl/Bj8smFEWLK3kZSRu8",
    completionYear: 2020,
    progressPercentage: 100,
    heroImageUrl: "/projects/mine-apt.jpg",
    galleryUrls: [],
    description: [
      paragraph(
        "p1",
        "Bakırköy Zuhuratbaba Mahallesi, Yeni İncirli Yolu No:23'te yer alan Mine Apartmanı, 2020 yılında tamamlanarak hak sahiplerine teslim edildi.",
      ),
    ],
  },
  {
    id: "static-defne-apt",
    title: "İncirli Cad. No:16 Defne Apt.",
    slug: "bakirkoy-incirli-cad-no-16-defne-apt",
    status: "completed",
    district: "Bakırköy",
    address: "İncirli Cd. No:16, Bakırköy / İstanbul",
    mapsUrl: "https://maps.app.goo.gl/uGTXYPzB1p5nm2Kd9",
    completionYear: 2023,
    progressPercentage: 100,
    heroImageUrl: "/projects/defne-apt.jpg",
    galleryUrls: [],
    description: [
      paragraph(
        "p1",
        "Bakırköy İncirli Caddesi No:16'da yer alan Defne Apartmanı, 2023 yılında tamamlanarak hak sahiplerine teslim edildi.",
      ),
    ],
  },
  {
    id: "static-kubilay-sk-defne-apt",
    title: "Kubilay Sk. No:4 Defne Apt.",
    slug: "bakirkoy-kubilay-sk-no-4-defne-apt",
    status: "completed",
    district: "Bakırköy",
    address: "Kubilay Sk. No:4, Bakırköy / İstanbul",
    mapsUrl: "https://maps.app.goo.gl/c7eNEVkAeVHzNMHH6",
    progressPercentage: 100,
    heroImageUrl: "/projects/kubilay-sk-defne-apt.jpg",
    galleryUrls: [],
    description: [
      paragraph(
        "p1",
        "Bakırköy Kubilay Sokak No:4'te yer alan Defne Apartmanı, tamamlanarak hak sahiplerine teslim edildi.",
      ),
    ],
  },
  {
    id: "static-zumrutbahce-sk-mine-apt",
    title: "Zümrütbahçe Sk. No:11 Mine Apt.",
    slug: "bakirkoy-zumrutbahce-sk-no-11-mine-apt",
    status: "completed",
    district: "Bakırköy",
    address: "Zuhuratbaba Mah. Zümrütbahçe Sk. No:11, Bakırköy / İstanbul",
    mapsUrl: "https://maps.app.goo.gl/L8C2y7SoRKurSXUP9",
    completionYear: 2023,
    progressPercentage: 100,
    heroImageUrl: "/projects/zumrutbahce-sk-mine-apt.jpg",
    galleryUrls: [],
    description: [
      paragraph(
        "p1",
        "Bakırköy Zuhuratbaba Mahallesi, Zümrütbahçe Sokak No:11'de yer alan Mine Apartmanı, 2023 yılında tamamlanarak hak sahiplerine teslim edildi.",
      ),
    ],
  },
  {
    id: "static-yuce-tarla-cad-makkas",
    title: "Yüce Tarla Cad. Makkas",
    slug: "bakirkoy-yuce-tarla-cad-makkas",
    status: "completed",
    district: "Bakırköy",
    address: "Yüce Tarla Cad., Bakırköy / İstanbul",
    mapsUrl: "https://maps.app.goo.gl/9K7Y4WB2DpBbzLn58",
    progressPercentage: 100,
    heroImageUrl: "/projects/yuce-tarla-cad-makkas.jpg",
    galleryUrls: [],
    description: [
      paragraph("p1", "Bakırköy Yüce Tarla Caddesi'nde yer alan bu bina, tamamlanarak hak sahiplerine teslim edildi."),
    ],
  },
  {
    id: "static-yucetarla-cad-camlik-cesme-sk",
    title: "Yücetarla Cad. – Çamlık Çeşme Sk. Köşesi",
    slug: "bakirkoy-yucetarla-cad-camlik-cesme-sk-kosesi",
    status: "completed",
    district: "Bakırköy",
    address: "Yücetarla Cad. ile Çamlık Çeşme Sk. kesişimi, Bakırköy / İstanbul",
    progressPercentage: 100,
    heroImageUrl: "/projects/yucetarla-cad-camlik-cesme-sk-aksam.jpg",
    galleryUrls: ["/projects/yucetarla-cad-camlik-cesme-sk-gunduz.jpg"],
    description: [
      paragraph(
        "p1",
        "Bakırköy'de Yücetarla Caddesi ile Çamlık Çeşme Sokak'ın kesiştiği köşede yer alan bu bina, tamamlanarak hak sahiplerine teslim edildi.",
      ),
    ],
  },
];
