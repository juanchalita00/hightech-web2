import type { NextConfig } from "next";
import redirects from "./content/redirects.json";
import { isPreviewNoindex, isProductionDeployment } from "./src/lib/deployment-env";

// Misma detección que robots y los hard gates (VERCEL_ENV > VERCEL_TARGET_ENV > NEXT_PUBLIC_DEPLOYMENT_ENV).
const isProduction = isProductionDeployment();

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isProduction ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }] : []),
];

// Vista previa (VERCEL_ENV !== "production"): todo el sitio con X-Robots-Tag noindex. Ver docs/NOINDEX-PREVIEWS.md.
const previewNoindexHeaders = isPreviewNoindex() ? [{ source: "/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : [];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [] },
  async redirects() {
    const base = redirects
      .filter((item) => item.status === "APPROVED")
      .map((item) => ({ source: item.source, destination: item.destination, statusCode: item.code as 301 | 302 | 303 | 307 | 308 }));
    // Los redirects de afiliados viven en vercel.json (scripts/sync-afiliados.mjs).
    const wwwToApex = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "www.polarizadoshightech.com" }],
      destination: "https://polarizadoshightech.com/:path*",
      statusCode: 301 as const,
    };
    return [wwwToApex, ...base];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // Validación de certificados: fuera de los buscadores (también va noindex en la página). No se bloquea en robots.txt.
      { source: "/certificados/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      ...previewNoindexHeaders,
    ];
  },
};

export default nextConfig;
