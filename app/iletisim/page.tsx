import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LocationCard } from "@/components/ui/LocationCard";
import { Footer } from "@/components/layout/Footer";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { FaqList } from "@/components/sections/FaqList";
import { getContactInfo } from "@/lib/sanity/content";
import { CONTACT_MAILTO } from "@/lib/data/contactEmail";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Bakırköy kentsel dönüşüm için Hacıosmanoğlu Yapı ile iletişime geçin: telefon, WhatsApp, e-posta ve ofis konumu. Ücretsiz keşif talebinde bulunun.",
  alternates: { canonical: "/iletisim" },
};

interface ChannelCardProps {
  icon: LucideIcon;
  title: string;
  detail: string;
  cta: string;
  href: string;
  external?: boolean;
}

function ChannelCard({ icon: Icon, title, detail, cta, href, external }: ChannelCardProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-canvasAlt">
        <Icon size={20} className="text-gold" />
      </span>
      <span className="mt-5 block font-semibold text-ink">{title}</span>
      <span className="mt-1 block flex-1 text-sm text-inkMuted">{detail}</span>
      <span className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian transition-transform group-hover:bg-gold-light group-active:scale-95">
        {cta}
      </span>
    </a>
  );
}

export default async function ContactPage() {
  const contact = await getContactInfo();

  return (
    <div className="bg-canvas">
      <div className="container-page pb-10 pt-24 md:pt-32">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "İletişim" }]} />
          <div className="mt-6">
            <SectionEyebrow>İletişim</SectionEyebrow>
            <h1 className="font-display text-display-lg text-ink">Bize ulaşın.</h1>
            <p className="mt-4 max-w-xl text-base text-inkMuted">
              Ücretsiz keşif ve tüm sorularınız için size en uygun yoldan ulaşın.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            <ChannelCard
              icon={Phone}
              title="Telefon"
              detail={contact.phone}
              cta="Hemen Ara"
              href={`tel:${contact.phoneHref}`}
            />
            <ChannelCard
              icon={MessageCircle}
              title="WhatsApp"
              detail="Fotoğraf ve konum paylaşarak hızlıca yazın."
              cta="Mesaj Gönder"
              href={`https://wa.me/${contact.whatsappNumber}`}
              external
            />
            <ChannelCard
              icon={Mail}
              title="E-posta"
              detail="E-posta uygulamanız ekibimizin adresleri dolu olarak açılır."
              cta="E-posta Gönder"
              href={CONTACT_MAILTO}
            />
          </div>

          <div className="mt-16">
            <SectionEyebrow>Konum</SectionEyebrow>
            <h2 className="font-display text-display-md text-ink">Bizi ziyaret edin.</h2>
            <LocationCard address={contact.address} directionsUrl={contact.googleProfileUrl} className="mt-8" />
          </div>

          <ProcessStepsSection className="mt-16" />

          <FaqList
            questions={["Ücretsiz keşif için ne yapmalıyım?", "Kat karşılığı ile nakit anlaşma arasındaki fark nedir?"]}
            className="mt-16 max-w-3xl"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}
