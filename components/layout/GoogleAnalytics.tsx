import Script from "next/script";

/**
 * Google Analytics 4 etiketi. Ölçüm Kimliği (G-...) Vercel'de
 * NEXT_PUBLIC_GA_MEASUREMENT_ID olarak ayarlanır; boşsa hiçbir şey yüklenmez.
 * Etiket sayfanın ilk HTML'inde yer alır (pazarlama panelinin etiket kontrolü bunu arar).
 */
export function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
