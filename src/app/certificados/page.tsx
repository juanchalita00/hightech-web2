import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Sin página índice ni lista de folios: /certificados/ responde 404 con la pantalla de "no encontramos".
export const metadata: Metadata = {
  title: "Certificado no encontrado",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function CertificadosIndex() {
  notFound();
}
