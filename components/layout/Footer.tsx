import Link from "next/link";
import { getContactInfo } from "@/lib/sanity/content";
import { GoogleReviewCard } from "@/components/ui/GoogleReviewCard";
import { SocialCards } from "@/components/ui/SocialCards";

export async function Footer() {
  const contact = await getContactInfo();

  return (
    <footer className="container-page mt-14 py-10 text-center">
      <GoogleReviewCard href={contact.googleProfileUrl} />
      <div className="mt-4">
        <SocialCards instagramUrl={contact.instagramUrl} facebookUrl={contact.facebookUrl} />
      </div>
      <div className="mt-12 border-t border-black/8 pt-10">
        <p className="font-display text-lg font-semibold text-ink">{contact.companyName}</p>
        <p className="mt-2 text-xs text-inkMuted">{contact.address}</p>
        <p className="mt-1 text-xs text-inkMuted">
          {contact.phone} · {contact.email}
        </p>
        <nav aria-label="Kurumsal" className="mt-4 flex justify-center gap-4 text-xs text-inkMuted">
          <Link href="/hakkimizda" className="hover:text-ink">
            Hakkımızda
          </Link>
          <Link href="/iletisim" className="hover:text-ink">
            İletişim
          </Link>
          <Link href="/gizlilik" className="hover:text-ink">
            Gizlilik / KVKK
          </Link>
        </nav>
        <p className="mt-4 font-mono text-[10px] text-inkMuted/70">
          © {new Date().getFullYear()} {contact.companyName} — Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
