/**
 * PDFs públicos de la Línea IR.
 * Archivos en public/fichas/, copiados de fichas_v3/descargables
 * (línea: 23 nov 2026; individuales por tono: 2 dic 2026).
 * Ultra Safe sigue en corrección: securityPdf queda en null, sin enlace.
 */
export const datasheets = {
  casa: {
    href: "/fichas/ficha-linea-ir-casa.pdf",
    label: "Descarga la ficha técnica (PDF)",
  },
  auto: {
    href: "/fichas/ficha-linea-ir-auto.pdf",
    label: "Ficha para auto (PDF)",
  },
  /** Ultra Safe sigue en corrección. No publicar un PDF ni un enlace roto. */
  securityPdf: null as string | null,
} as const;

export const securityDatasheetLabel = "Ficha técnica (PDF)";

export type LineaIrToneId = "IR75" | "IR50" | "IR35" | "IR15" | "IR5";

export function toneDatasheet(id: LineaIrToneId, kind: "casa" | "auto"): { href: string; label: string } {
  return {
    href: `/fichas/ficha-${id.toLowerCase()}-${kind}.pdf`,
    label: kind === "auto" ? `Ficha ${id} (PDF)` : "Descarga la ficha técnica (PDF)",
  };
}
