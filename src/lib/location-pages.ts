import { localBusinessSchema } from "@/lib/seo";
import { addressLine, hoursLabel, onSitePolicy } from "@/lib/public-facts";

/**
 * Zona de atención, confirmada por Fer, 23 nov 2026, 16:26.
 * Se atiende toda la zona metropolitana de Guadalajara.
 * Ejemplos de donde más se trabaja: en Zapopan, Puerta de Hierro, Valle Real y Andares;
 * en Guadalajara, Providencia. No es una lista cerrada ni una promesa de exclusividad.
 * El areaServed del schema sigue siendo solo las ciudades Zapopan y Guadalajara.
 *
 * Brief 13 dic 2026 (§8): cada página con un caso y un dato propios y reales, menos de 30 % de texto repetido.
 * El aeropuerto no es caso de Guadalajara (está en Tlajomulco). No se nombra a ninguna empresa contratante.
 */
export const metroAreaPhrase = "Atendemos toda la zona metropolitana de Guadalajara.";

export const zoneExamples = {
  Zapopan: "En Zapopan, donde más trabajamos es en Puerta de Hierro, Valle Real y Andares.",
  Guadalajara: "En Guadalajara, donde más trabajamos es en Providencia.",
} as const;

export type ServiceCity = "Zapopan" | "Guadalajara";

export const locationFaqs = {
  Zapopan: [
    {
      q: "¿El taller está en Zapopan?",
      a: `Sí. ${addressLine} ${hoursLabel}`,
    },
    {
      q: "¿Instalan el auto en mi casa?",
      a: onSitePolicy,
    },
    {
      q: "¿Puedo esperar mientras polarizan mi auto?",
      a: "Sí, si el trabajo es corto. Hay un escritorio para trabajar. Si es el auto completo, conviene dejarlo y regresar.",
    },
  ],
  Guadalajara: [
    {
      q: "¿Hay que ir a Zapopan para cotizar una casa?",
      a: "No. Con fotos y medidas aproximadas empezamos. La instalación se agenda en tu casa o tu negocio.",
    },
    {
      q: "¿Trabajan en Providencia?",
      a: "Sí. Es donde más trabajamos en Guadalajara. También vamos al resto de la ciudad.",
    },
    {
      q: "¿El auto se polariza en Guadalajara?",
      a: "El auto se trabaja en nuestro taller de Zapopan, con cita. Solo vamos por él si es una flotilla o un auto de agencia.",
    },
  ],
} as const;

/** LocalBusiness del sitio, con openingHoursSpecification de public-facts / seo.ts. */
export function locationBusinessSchema() {
  return localBusinessSchema();
}

export function locationFaqSchema(city: ServiceCity) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "es-MX",
    mainEntity: locationFaqs[city].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
