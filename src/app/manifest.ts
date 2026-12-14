import type { MetadataRoute } from "next";
import { brandName } from "@/lib/public-facts";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brandName,
    short_name: "Hightech",
    description: `${brandName}. Película nanocerámica HIGHTECH para casa, negocio y auto. Instalamos en Zapopan y Guadalajara.`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#293462",
    lang: "es-MX",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
