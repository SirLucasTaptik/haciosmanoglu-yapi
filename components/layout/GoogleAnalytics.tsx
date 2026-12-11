import Script from "next/script";

/**
 * Google Analytics 4 etiketi (Hacıosmanoğlu Yapı mülkü, G-6JHYEQY84K).
 * Vercel'de NEXT_PUBLIC_GA_MEASUREMENT_ID ayarlanırsa o kullanılır.
 * Etiket sayfanın ilk HTML'inde yer alır (pazarlama panelinin etiket kontrolü bunu arar).
 */
export function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-6JHYEQY84K";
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
