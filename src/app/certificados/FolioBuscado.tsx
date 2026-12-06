"use client";

import { usePathname } from "next/navigation";

/** Muestra el folio que se buscó, para que la persona vea si lo escribió mal. */
export function FolioBuscado({ className }: { className?: string }) {
  const pathname = usePathname() ?? "";
  const match = pathname.match(/^\/certificados\/([^/]+)\/?$/);
  if (!match) return null;
  let folio = match[1];
  try {
    folio = decodeURIComponent(folio);
  } catch {
    // Se deja como venía.
  }
  folio = folio.trim().slice(0, 60);
  if (!folio) return null;
  return (
    <p className={className}>
      Folio que buscaste: <strong>{folio}</strong>
    </p>
  );
}
