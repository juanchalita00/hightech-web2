import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { certificadoMetadata } from "@/lib/certificados";

// Sin página índice ni lista de folios: /certificados/ responde 404 con la pantalla de "no encontramos".
export const metadata: Metadata = certificadoMetadata("Certificado no encontrado", "Revisa el folio del certificado.");

export default function CertificadosIndex() {
  notFound();
}
