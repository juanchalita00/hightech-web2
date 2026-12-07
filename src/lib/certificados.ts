import type { Metadata } from "next";
import data from "../../content/certificados.json";

type CertificadoBase = {
  folio: string;
  nombre: string;
  lugar: string;
  expedido: string;
  estado: string;
  pdf?: string;
};

/** Certificado de curso: trae curso, fechas, horas y «en representación de». */
export type CertificadoCurso = CertificadoBase & {
  curso: string;
  inicio: string;
  fin: string;
  horas: number;
  representacion: string;
  tipo?: string;
};

/** Certificado con `tipo` (adenda 7, p. ej. «Instalador Certificado Hightech»): sin curso, fechas, horas ni representación. */
export type CertificadoTipo = CertificadoBase & {
  tipo: string;
  curso?: undefined;
  inicio?: undefined;
  fin?: undefined;
  horas?: undefined;
  representacion?: undefined;
};

export type Certificado = CertificadoCurso | CertificadoTipo;

const certificados: Certificado[] = data.certificados as Certificado[];

/** Si trae `curso`, es de curso; si trae `tipo` y no `curso`, se muestra como certificado de tipo. */
export function esCertificadoDeCurso(cert: Certificado): cert is CertificadoCurso {
  return typeof cert.curso === "string";
}

export const certificadoEmisor = data.emisor;

// Fuera de Google: noindex en la página (y X-Robots-Tag en next.config.ts). No va en el sitemap ni en el menú.
const robots = { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };

/**
 * Metadatos de las páginas de certificados con la marca «Hightech Polarizados» (Fer, 6-dic-2026),
 * en vez de la plantilla general del sitio. Solo aplica a /certificados.
 */
export function certificadoMetadata(title: string, description: string, canonical?: string): Metadata {
  const full = `${title} | ${data.emisor}`;
  return {
    title: { absolute: full },
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots,
    openGraph: { type: "website", locale: "es_MX", siteName: data.emisor, title: full, description, images: [{ url: "/og/hightech-og.jpg", width: 1200, height: 630, alt: data.emisor }] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og/hightech-og.jpg"] },
  };
}

/** Largo máximo que se acepta en el buscador (un folio real mide 11). */
export const FOLIO_MAX_LENGTH = 40;

/**
 * La única normalización de folios (buscador, /certificados/[folio] y validación).
 * - quita espacios por fuera y por dentro, y pasa a mayúsculas;
 * - guiones raros (‐ – — −) cuentan como guion normal;
 * - con guiones de más o de menos, un folio HT + 2 dígitos + 5 caracteres queda como HT-AA-XXXXX:
 *   "ht 26 xexns", "HT26XEXNS", "ht--26-xexns" → "HT-26-XEXNS".
 * Lo que no tiene esa forma solo se limpia (y luego no se encuentra).
 */
export function normalizeFolio(raw: string): string {
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    // Si el folio trae un % suelto se usa tal cual.
  }
  const clean = value
    .normalize("NFKC")
    .replace(/[‐-―−]/g, "-")
    .replace(/\s+/g, "")
    .toUpperCase();
  const compact = clean.replace(/-+/g, "");
  const match = compact.match(/^HT(\d{2})([A-Z0-9]{5})$/);
  if (match) return `HT-${match[1]}-${match[2]}`;
  return clean.replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
}

export type FolioInput = { ok: true; folio: string } | { ok: false; reason: "vacio" | "invalido" };

/**
 * Lo que escribe la persona en el buscador:
 * - vacío → se queda en /certificados con un mensaje;
 * - basura (símbolos, demasiado largo) → se queda con un mensaje;
 * - lo demás → se busca en /certificados/<FOLIO>/ (si no existe, ahí sale el 404 amable).
 */
export function parseFolioInput(raw: string | undefined | null): FolioInput {
  if (raw == null || raw.trim() === "") return { ok: false, reason: "vacio" };
  const folio = normalizeFolio(raw);
  if (!folio) return { ok: false, reason: "vacio" };
  if (folio.length > FOLIO_MAX_LENGTH || !/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(folio)) return { ok: false, reason: "invalido" };
  return { ok: true, folio };
}

/** Solo se encuentran los folios con estado VALIDO. */
export function getCertificado(rawFolio: string): Certificado | undefined {
  const folio = normalizeFolio(rawFolio);
  return certificados.find((item) => item.estado === "VALIDO" && normalizeFolio(item.folio) === folio);
}

export function getCertificadoFolios(): string[] {
  return certificados.filter((item) => item.estado === "VALIDO").map((item) => item.folio);
}

const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function parts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

/** "2026-12-06" → "6 de diciembre de 2026" (sin zona horaria de por medio). */
export function fechaLarga(iso: string): string {
  const { year, month, day } = parts(iso);
  return `${day} de ${meses[month - 1]} de ${year}`;
}

/** Rango corto: "Del 4 al 6 de diciembre de 2026". */
export function rangoFechas(inicioIso: string, finIso: string): string {
  const a = parts(inicioIso);
  const b = parts(finIso);
  if (a.year === b.year && a.month === b.month) return `Del ${a.day} al ${b.day} de ${meses[b.month - 1]} de ${b.year}`;
  if (a.year === b.year) return `Del ${a.day} de ${meses[a.month - 1]} al ${b.day} de ${meses[b.month - 1]} de ${b.year}`;
  return `Del ${fechaLarga(inicioIso)} al ${fechaLarga(finIso)}`;
}
