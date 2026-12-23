import Link from "next/link";
import { getContactInfo } from "@/lib/sanity/content";
import { GoogleReviewCard } from "@/components/ui/GoogleReviewCard";
import { SocialCards } from "@/components/ui/SocialCards";

const FOOTER_LINKS = [
  { href: "/projeler", label: "Projeler" },
  { href: "/yapi-kalitemiz", label: "Yapı Kalitemiz" },
  { href: "/bakirkoy-kentsel-donusum-rehberi", label: "Bakırköy Kentsel Dönüşüm Rehberi" },
  { href: "/kentsel-donusum-istanbul", label: "Kentsel Dönüşüm İstanbul" },
  { href: "/bakirkoy-kentsel-donusum-mudurlugu", label: "Bakırköy Kentsel Dönüşüm Müdürlüğü" },
  { href: "/bakirkoy-kentsel-donusum-ofisi", label: "Bakırköy Kentsel Dönüşüm Ofisi" },
  { href: "/kentsel-donusum-avukati-bakirkoy", label: "Kentsel Dönüşüm Avukatı Bakırköy" },
  { href: "/istanbul-kentsel-donusum-kira-yardimi-ne-kadar", label: "Kentsel Dönüşüm Kira Yardımı" },
  { href: "/bakirkoy-kentsel-donusum-kat-izni", label: "Bakırköy Kentsel Dönüşüm Kat İzni" },
  { href: "/kentsel-donusumde-mansart-cati", label: "Kentsel Dönüşümde Mansart Çatı" },
  { href: "/kentsel-donusum-istanbul-yarisi-bizden", label: "Kentsel Dönüşüm İstanbul Yarısı Bizden" },
  { href: "/muteahhit-secimi-ve-teklif-karsilastirma", label: "Müteahhit Seçimi ve Teklif Karşılaştırma" },
  { href: "/bakirkoy-muteahhit-hizmetlerinde-guvenin-ve-kalitenin-adresi", label: "Bakırköy Müteahhit: Güven ve Kalite" },
  { href: "/riskli-yapi-tespiti-ve-karot", label: "Riskli Yapı Tespiti ve Karot" },
  { href: "/blog", label: "Blog" },
  { href: "/binam-riskli-mi", label: "Binam riskli mi?" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
  { href: "/gizlilik-politikasi", label: "Gizlilik ve KVKK" },
];

export async function Footer() {
  const contact = await getContactInfo();

  return (
    <footer className="container-page mt-14 py-10 text-center">
      <GoogleReviewCard href={contact.googleProfileUrl} />
      <div className="mt-4">
        <SocialCards instagramUrl={contact.instagramUrl} facebookUrl={contact.facebookUrl} />
      </div>
      <nav aria-label="Alt menü" className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {FOOTER_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-inkMuted transition-colors hover:text-gold-dark">
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="mt-8 border-t border-black/8 pt-10">
        <p className="font-display text-lg font-semibold text-ink">{contact.companyName}</p>
        <p className="mt-2 text-xs text-inkMuted">{contact.address}</p>
        <p className="mt-1 text-xs text-inkMuted">
          {contact.phone} · {contact.email}
        </p>
        <p className="mt-4 font-mono text-[10px] text-inkMuted">
          © {new Date().getFullYear()} {contact.companyName} — Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
