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
    id: "static-defne-apt",
    title: "Defne Apt.",
    slug: "defne-apt",
    status: "completed",
    district: "Bakırköy",
    address: "İncirli Cd. No:16, Bakırköy / İstanbul",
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
];
