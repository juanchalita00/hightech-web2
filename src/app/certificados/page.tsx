import type { Metadata } from "next";
import { certificadoMetadata, parseFolioInput } from "@/lib/certificados";
import { FolioSearch } from "./FolioSearch";
import styles from "./certificados.module.css";

// Buscador de folio. 200 con noindex; fuera del sitemap y del menú. No lista folios.
// El form GET llega a /certificados/?folio=...: si el folio sirve, src/middleware.ts ya redirigió (307)
// a /certificados/<FOLIO>/ con la misma parseFolioInput. Aquí solo llega lo vacío o la basura.
export const metadata: Metadata = certificadoMetadata(
  "Consulta un certificado",
  "Escribe el folio de tu certificado para ver si es válido.",
  "/certificados/",
);

type Props = { searchParams: Promise<{ folio?: string | string[] }> };

export default async function CertificadosIndex({ searchParams }: Props) {
  const params = await searchParams;
  const raw = Array.isArray(params.folio) ? params.folio[0] : params.folio;
  const input = raw === undefined ? null : parseFolioInput(raw);
  const error = input && !input.ok ? input.reason : null;

  return (
    <section className={styles.page}>
      <div className={styles.wrap}>
        <p className={`eyebrow ${styles.kicker}`}>Validación de certificado</p>
        <div className={`${styles.card} ${styles.body}`}>
          <h1 className={styles.missTitle}>Consulta un certificado</h1>
          <p className={styles.missText}>Escribe el folio y te decimos si el certificado es válido.</p>
          <FolioSearch defaultValue={error === "invalido" ? (raw ?? "").slice(0, 60) : ""} error={error} />
        </div>
      </div>
    </section>
  );
}
