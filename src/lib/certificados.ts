import data from "../../content/certificados.json";

export type Certificado = (typeof data.certificados)[number];

export const certificadoEmisor = data.emisor;

/** Mayúsculas, sin espacios y con guiones normales: "ht-cur-2026-001 " → "HT-CUR-2026-001". */
export function normalizeFolio(raw: string): string {
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    // Si el folio trae un % suelto se usa tal cual.
  }
  return value
    .normalize("NFKC")
    .replace(/[‐-―−]/g, "-")
    .replace(/\s+/g, "")
    .toUpperCase();
}

/** Solo se encuentran los folios con estado VALIDO. */
export function getCertificado(rawFolio: string): Certificado | undefined {
  const folio = normalizeFolio(rawFolio);
  return data.certificados.find((item) => item.estado === "VALIDO" && normalizeFolio(item.folio) === folio);
}

export function getCertificadoFolios(): string[] {
  return data.certificados.filter((item) => item.estado === "VALIDO").map((item) => item.folio);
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
