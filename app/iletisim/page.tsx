import type { Metadata } from "next";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LocationCard } from "@/components/ui/LocationCard";
import { Footer } from "@/components/layout/Footer";
import { getContactInfo } from "@/lib/sanity/content";
import { CONTACT_MAILTO } from "@/lib/data/contactEmail";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Hacıosmanoğlu Yapı ile iletişime geçin — ücretsiz keşif talebinde bulunun.",
  alternates: { canonical: "/iletisim" },
};

export default async function ContactPage() {
  const contact = await getContactInfo();

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "İletişim" }]} />
        <div className="mt-6">
          <SectionEyebrow>İletişim</SectionEyebrow>
          <h1 className="font-display text-display-lg text-ink">Bize ulaşın.</h1>
        </div>

        <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
          <a
            href={`tel:${contact.phoneHref}`}
            className="flex flex-col items-center gap-1.5 rounded-2xl bg-canvasAlt py-4"
          >
            <Phone size={17} className="text-gold" />
            <span className="text-[11px] text-inkMuted">Ara</span>
          </a>
          <a
            href={`https://wa.me/${contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 rounded-2xl bg-canvasAlt py-4"
          >
            <MessageCircle size={17} className="text-gold" />
            <span className="text-[11px] text-inkMuted">WhatsApp</span>
          </a>
          <a href={CONTACT_MAILTO} className="flex flex-col items-center gap-1.5 rounded-2xl bg-canvasAlt py-4">
            <Mail size={17} className="text-gold" />
            <span className="text-[11px] text-inkMuted">E-posta</span>
          </a>
        </div>

        <div className="mt-10 max-w-md rounded-3xl bg-canvasAlt p-6 md:p-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Ücretsiz keşif için yazın.</h2>
          <p className="mt-2 text-sm text-inkMuted">
            Butona dokunun, e-posta uygulamanız ekibimizin adresleri dolu olarak açılsın. Adınızı, telefonunuzu ve
            talebinizi yazıp göndermeniz yeterli.
          </p>
          <a
            href={CONTACT_MAILTO}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-obsidian transition-transform hover:bg-gold-light active:scale-95"
          >
            <Mail size={16} />
            E-posta Gönder
          </a>
        </div>

        <div className="mt-14">
          <SectionEyebrow>Konum</SectionEyebrow>
          <h2 className="font-display text-display-md text-ink">Bizi ziyaret edin.</h2>
          <LocationCard
            address={contact.address}
            googleProfileUrl={contact.googleProfileUrl}
            className="mt-8 max-w-5xl"
          />
        </div>

        <Footer />
      </div>
    </div>
  );
}
