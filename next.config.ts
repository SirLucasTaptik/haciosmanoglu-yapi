import type { NextConfig } from "next";

// Old project URLs → district-first SEO slugs (kept so shared links keep working).
const OLD_PROJECT_SLUGS: Record<string, string> = {
  "zuhuratbaba-cad-kose": "bakirkoy-zuhuratbaba-cad-dort-yol-kosesi",
  "mine-apt": "bakirkoy-yeni-incirli-yolu-no-23-mine-apt",
  "defne-apt": "bakirkoy-incirli-cad-no-16-defne-apt",
  "kubilay-sk-defne-apt": "bakirkoy-kubilay-sk-no-4-defne-apt",
  "zumrutbahce-sk-mine-apt": "bakirkoy-zumrutbahce-sk-no-11-mine-apt",
  "yuce-tarla-cad-makkas": "bakirkoy-yuce-tarla-cad-makkas",
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    // Canonical host is www.haciosmanogluyapi.com — send the bare domain there.
    return [
      ...Object.entries(OLD_PROJECT_SLUGS).map(([from, to]) => ({
        source: `/projeler/${from}`,
        destination: `/projeler/${to}`,
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "haciosmanogluyapi.com" }],
        destination: "https://www.haciosmanogluyapi.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
