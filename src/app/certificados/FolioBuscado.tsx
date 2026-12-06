"use client";

import { usePathname } from "next/navigation";
import { FolioSearch } from "./FolioSearch";

/**
 * Buscador del 404, precargado con el folio que se buscó (sale de la URL).
 * No importa src/lib/certificados.ts para no mandar los folios al navegador.
 */
export function FolioBuscado() {
  const pathname = usePathname() ?? "";
  const match = pathname.match(/^\/certificados\/([^/]+)\/?$/);
  let folio = match?.[1] ?? "";
  try {
    folio = decodeURIComponent(folio);
  } catch {
    // Se deja como venía.
  }
  return <FolioSearch id="folio-404" defaultValue={folio.trim().slice(0, 60)} />;
}
