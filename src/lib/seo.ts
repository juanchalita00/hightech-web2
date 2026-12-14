import { attentionHours, brandAlternateNames, brandName, peso, prices } from "@/lib/public-facts";
import { socialSameAs } from "@/lib/social";
import { truth } from "@/lib/truth";

export function canonicalUrl(path = "/") {
  const normalized = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return new URL(normalized, truth.site.canonicalBaseUrl).toString();
}

const schemaDescription = `${brandName}. Película nanocerámica HIGHTECH, línea IR, para ventanas de casa, negocio y auto. Instalamos en Zapopan y Guadalajara.`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${truth.site.canonicalBaseUrl}/#organization`,
    name: brandName,
    alternateName: [...brandAlternateNames],
    description: schemaDescription,
    url: truth.site.canonicalBaseUrl,
    telephone: truth.contact.phoneE164,
    email: truth.contact.emailSales,
    sameAs: socialSameAs(),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${truth.site.canonicalBaseUrl}/#website`,
    url: truth.site.canonicalBaseUrl,
    name: brandName,
    alternateName: [...brandAlternateNames],
    publisher: { "@id": `${truth.site.canonicalBaseUrl}/#organization` },
    inLanguage: "es-MX",
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${truth.site.canonicalBaseUrl}/#localbusiness`,
    name: brandName,
    alternateName: [...brandAlternateNames],
    description: schemaDescription,
    url: truth.site.canonicalBaseUrl,
    image: `${truth.site.canonicalBaseUrl}/brand/hightech-logo.png`,
    telephone: truth.contact.phoneE164,
    email: truth.contact.emailSales,
    parentOrganization: { "@id": `${truth.site.canonicalBaseUrl}/#organization` },
    sameAs: socialSameAs(),
    address: {
      "@type": "PostalAddress",
      streetAddress: truth.contact.exactAddress.streetAddress,
      addressLocality: truth.contact.exactAddress.addressLocality,
      addressRegion: truth.contact.exactAddress.addressRegion,
      postalCode: truth.contact.exactAddress.postalCode,
      addressCountry: truth.contact.exactAddress.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 20.6839,
      longitude: -103.4262,
    },
    hasMap: truth.contact.mapsUrl,
    priceRange: "$$",
    makesOffer: [
      // Auto y parabrisas: sin fuente del IVA. Solo «desde», sin valueAddedTaxIncluded (brief 13 dic 2026).
      {
        "@type": "Offer",
        name: "Polarizado automotriz",
        description: `Desde ${peso(prices.autoFrom)}, ${prices.autoIncludes}.`,
        priceCurrency: "MXN",
        priceSpecification: { "@type": "PriceSpecification", minPrice: prices.autoFrom, priceCurrency: "MXN" },
      },
      {
        "@type": "Offer",
        name: "Parabrisas completo, nanocerámica",
        description: `Desde ${peso(prices.windshieldFrom)}, parabrisas completo.`,
        priceCurrency: "MXN",
        priceSpecification: { "@type": "PriceSpecification", minPrice: prices.windshieldFrom, priceCurrency: "MXN" },
      },
      {
        "@type": "Offer",
        name: "Nanocerámica IR5, IR15, IR35 e IR50 para casa y negocio",
        description: `Desde ${peso(prices.nanoFrom)} por metro cuadrado, más IVA. El proyecto tiene un mínimo de ${peso(prices.projectMinimum)} + IVA.`,
        priceCurrency: "MXN",
        priceSpecification: { "@type": "UnitPriceSpecification", minPrice: prices.nanoFrom, priceCurrency: "MXN", unitText: "m²", valueAddedTaxIncluded: false },
      },
      {
        "@type": "Offer",
        name: "Nanocerámica IR75 para casa y negocio",
        description: `Desde ${peso(prices.nanoIr75From)} por metro cuadrado, más IVA. El proyecto tiene un mínimo de ${peso(prices.projectMinimum)} + IVA.`,
        priceCurrency: "MXN",
        priceSpecification: { "@type": "UnitPriceSpecification", minPrice: prices.nanoIr75From, priceCurrency: "MXN", unitText: "m²", valueAddedTaxIncluded: false },
      },
      {
        "@type": "Offer",
        name: "Plata Reflex y esmerilado para casa y negocio",
        description: `Desde ${peso(prices.architectureFrom)} por metro cuadrado, más IVA. El proyecto tiene un mínimo de ${peso(prices.projectMinimum)} + IVA.`,
        priceCurrency: "MXN",
        priceSpecification: { "@type": "UnitPriceSpecification", minPrice: prices.architectureFrom, priceCurrency: "MXN", unitText: "m²", valueAddedTaxIncluded: false },
      },
    ],
    areaServed: [
      { "@type": "City", name: "Zapopan" },
      { "@type": "City", name: "Guadalajara" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...attentionHours.dayOfWeek],
        opens: attentionHours.opens,
        closes: attentionHours.closes,
      },
    ],
  };
}

/** Open Graph base. Las páginas lo repiten con su url (Next reemplaza openGraph completo, no lo mezcla). */
export const baseOpenGraph = {
  type: "website" as const,
  locale: "es_MX",
  siteName: brandName,
  images: [{ url: "/og/hightech-og.jpg", width: 1200, height: 630, alt: `${brandName} · Película nanocerámica HIGHTECH para casa, negocio y auto` }],
};

/** og:url igual al canonical de la página (brief 13 dic 2026, §7). */
export function ogFor(path: string) {
  return { ...baseOpenGraph, url: path };
}
