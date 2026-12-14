/** Hechos públicos de esta ronda. El nombre del dueño no se publica. */

/** Nombre de la empresa en títulos, siteName, OG, manifiesto, RSS, pie y esquema. Decisión de Fer, 13 dic 2026. */
export const brandName = "Hightech Polarizados";
/** Otras formas en que la gente escribe el nombre. Solo para el esquema (alternateName). */
export const brandAlternateNames = ["HIGHTECH Polarizados", "High Tech Polarizados"] as const;

export const hoursLabel = "Lunes a sábado, de 10:00 a 19:00, con cita. Domingo cerrado.";

/** Horario de atención para schema. Misma fuente que hoursLabel. Confirmado por Fer, 23 nov 2026. */
export const attentionHours = {
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const,
  opens: "10:00",
  closes: "19:00",
} as const;

export const addressLine = "Tomás Mann 5348, Jardines Vallarta, 45027 Zapopan, Jal.";

export const phoneDisplay = "33 2228 9017";

export const onSitePolicy =
  "En taller con cita. A domicilio solo flotillas o autos de agencia.";

export const responsePromise = "Te contestamos el mismo día.";

export const airportName = "Aeropuerto Internacional de Guadalajara";

export const ctaQuote = "Cotizar";
export const ctaWhatsapp = "WhatsApp";

/** Reseñas del perfil de Google al 15 de octubre de 2026. Se publica "+70 reseñas", sin promedio. */
export const googleProfile = { count: 70 };

/**
 * Precios «desde». Origen: tabla hightech_precios (Supabase), leída por Rod el 13 dic 2026; todas con incluye_iva = false.
 * Auto y parabrisas: la tabla no trae autos y no hay fuente del IVA del auto. En texto y esquema solo «desde», sin «+ IVA».
 */
export const prices = {
  autoFrom: 4000, // sin dato de IVA (no decir «+ IVA» ni «IVA incluido»)
  autoIncludes: "laterales y medallón",
  architectureFrom: 600, // + IVA. Soluciones: Plata Reflex y esmerilado liso (REFLECTA_5, ESMERILADO)
  nanoFrom: 850, // + IVA. Nanocerámica IR5, IR15, IR35, IR50 (NANO_5/15/35/50)
  nanoIr75From: 1000, // + IVA. Nanocerámica IR75 (NANO_IR75)
  projectMinimum: 1500, // + IVA. Mínimo de proyecto casa/negocio (config minimo_pedido); no es el piso del parabrisas
  windshieldFrom: 1500, // sin dato de IVA, igual que el auto
};

/**
 * Plazos de garantía: UNA sola fuente para /garantias/, /nosotros/, la portada y los términos.
 * Película exterior (protección exterior): 1 año. Corrección 2, 13-dic-2026 (pedido de Marcos).
 * El esmerilado comparte ese plazo, como ya decían /nosotros/ y los términos. No usar content/warranties.json:
 * esa lista está cerrada mientras warrantiesApproved=false.
 */
export const warranties = {
  nano: "10 años",
  plataReflex: "5 años",
  security: "5 o 10 años, según la película",
  exterior: "1 año",
} as const;

/** Formato de precio en pesos sin decimales: $1,000. */
export const peso = (value: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(value);

export const geo = { latitude: 20.6839, longitude: -103.4262 };

export const installTimes = [
  { job: "Dos laterales", time: "40–60 min" },
  { job: "Parabrisas", time: "40–60 min" },
  { job: "Dos laterales y parabrisas", time: "cerca de 1 h 30 min" },
  { job: "Vehículo completo", time: "cerca de 3 h" },
] as const;

export const installNote =
  "Calculamos de 20 a 30 minutos por ventana; el tiempo puede variar según el modelo.";

export const waitingCopy =
  "No hay una sala de espera formal. Si el trabajo es corto, puedes quedarte: hay un escritorio para trabajar. Si es el auto completo, la mayoría prefiere dejarlo y regresar.";
