import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { ClickTracker } from "@/components/analytics/ClickTracker";
import { CookieConsent } from "@/components/analytics/CookieConsent";
import { CONSENT_STORAGE_KEY } from "@/lib/analytics";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { getContactInfo } from "@/lib/sanity/content";

// One neutral sans for everything — headlines included — at a wide weight
// range so heavy display type and light body copy share the same face.
// This is the Apple typographic approach: no separate display serif.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Utility face — for stats, dates, progress percentages: technical precision.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

// Google Analytics 4 measurement ID (env override allowed).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-6JHYEQY84K";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haciosmanogluyapi.com";

// Re-fetch Sanity content at most once a minute, so Studio edits show up without a redeploy.
export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hacıosmanoğlu Yapı | Bakırköy Kentsel Dönüşüm",
    template: "%s | Hacıosmanoğlu Yapı",
  },
  description:
    "Hacıosmanoğlu Yapı (Haciosmanoglu Yapi): 1984'ten bu yana Bakırköy ve İstanbul genelinde güvenilir kentsel dönüşüm ve inşaat hizmetleri.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "Hacıosmanoğlu Yapı",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "Iizv1NycKTHiQ-0Ce3ywe25DKjWOv26ajU2dHNMm2vs",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const contact = await getContactInfo();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${siteUrl}/#organization`,
    name: contact.companyName,
    alternateName: ["Hacıosmanoğlu Yapı", "Haciosmanoglu Yapi", "Hacıosmanoğlu İnşaat"],
    description: "1984'ten bu yana Bakırköy ve İstanbul genelinde kentsel dönüşüm ve konut inşaatı yapan aile şirketi.",
    foundingDate: "1984",
    founder: { "@type": "Person", name: "İrfan Cem Hacıosmanoğlu" },
    employee: [
      { "@type": "Person", name: "İrfan Cem Hacıosmanoğlu", jobTitle: "Kurucu" },
      { "@type": "Person", name: "Ömer Faruk Hacıosmanoğlu", jobTitle: "Yönetici" },
    ],
    logo: `${siteUrl}/logo.jpeg`,
    areaServed: ["Bakırköy", "İstanbul"],
    image: `${siteUrl}/logo.jpeg`,
    telephone: contact.phone,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.replace(/,?\s*\d{5}.*$/, ""),
      postalCode: contact.address.match(/\b\d{5}\b/)?.[0],
      addressLocality: "Bakırköy",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    url: siteUrl,
    hasMap: contact.googleProfileUrl,
    sameAs: [contact.googleProfileUrl, contact.instagramUrl, contact.facebookUrl],
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "HACIOSMANOĞLU YAPI",
    url: `${siteUrl}/`,
    inLanguage: "tr",
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <html lang="tr" className={`${inter.variable} ${plexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
        />
        <Header companyName={contact.companyName} phone={contact.phone} phoneHref={contact.phoneHref} />
        <main className="pb-24 md:pb-0">{children}</main>
        <WhatsAppButton />
        <MobileBottomNav />
        <ClickTracker />
        <CookieConsent />
        <Script id="ga4" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var c=null;try{c=localStorage.getItem('${CONSENT_STORAGE_KEY}')}catch(e){}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied'});gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
