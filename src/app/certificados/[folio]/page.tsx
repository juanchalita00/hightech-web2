import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { certificadoEmisor, certificadoMetadata, esCertificadoDeCurso, fechaLarga, getCertificado, getCertificadoFolios, rangoFechas } from "@/lib/certificados";
import { truth } from "@/lib/truth";
import styles from "../certificados.module.css";

// noindex, nofollow: va en certificadoMetadata (y X-Robots-Tag en next.config.ts).
export function generateStaticParams() {
  return getCertificadoFolios().map((folio) => ({ folio }));
}

export async function generateMetadata({ params }: { params: Promise<{ folio: string }> }): Promise<Metadata> {
  const { folio } = await params;
  const cert = getCertificado(folio);
  if (!cert) return certificadoMetadata("Certificado no encontrado", "Revisa el folio del certificado.");
  // De curso: no cambia. Con `tipo` (instalador): la descripción nombra el tipo, sin hablar de curso.
  const description = esCertificadoDeCurso(cert)
    ? `Validación del certificado ${cert.folio}, emitido por ${certificadoEmisor}.`
    : `Validación del certificado ${cert.folio} (${cert.tipo}), emitido por ${certificadoEmisor}.`;
  return certificadoMetadata(`Certificado válido ${cert.folio}`, description, `/certificados/${cert.folio}/`);
}

export default async function CertificadoPage({ params }: { params: Promise<{ folio: string }> }) {
  const { folio } = await params;
  const cert = getCertificado(folio);
  if (!cert) notFound();

  // De curso: todo como antes. Con `tipo` (adenda 7): «Tipo» y sin Fechas, Duración ni En representación de.
  const detalle: { label: string; value: React.ReactNode }[] = esCertificadoDeCurso(cert)
    ? [
        { label: "Curso", value: cert.curso },
        { label: "Fechas", value: rangoFechas(cert.inicio, cert.fin) },
        { label: "Duración", value: `${cert.horas} horas` },
        { label: "Lugar", value: cert.lugar },
        { label: "En representación de", value: cert.representacion },
      ]
    : [
        { label: "Tipo", value: cert.tipo },
        { label: "Lugar", value: cert.lugar },
      ];

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Folio", value: cert.folio },
    ...detalle,
    { label: "Expedido", value: fechaLarga(cert.expedido) },
    {
      label: "Estado",
      value: (
        <span className={styles.status}>
          <Icon name="check" size={16} />
          Válido
        </span>
      ),
    },
  ];

  return (
    <section className={styles.page}>
      <div className={styles.wrap}>
        <p className={`eyebrow ${styles.kicker}`}>Validación de certificado</p>
        <article className={styles.card} aria-labelledby="cert-estado">
          <header className={styles.seal}>
            <span className={styles.sealIcon} aria-hidden="true">
              <Icon name="check" size={30} />
            </span>
            <div className={styles.sealText}>
              <h1 id="cert-estado">Certificado válido</h1>
              <p>Emitido por {certificadoEmisor}</p>
            </div>
          </header>
          <div className={styles.body}>
            <p className={styles.label}>Otorgado a</p>
            <p className={styles.name}>{cert.nombre}</p>
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div className={styles.fact} key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            {cert.pdf ? (
              <a className={`button button-primary ${styles.download}`} href={cert.pdf} download={`Certificado-${cert.folio}.pdf`} type="application/pdf">
                <Icon name="arrow" size={18} className={styles.downloadIcon} />
                Descargar certificado (PDF)
              </a>
            ) : null}
          </div>
          {/* Pie discreto (adenda 6): logo chico + folio y dominio en gris. «Emitido por…» ya va en el sello. */}
          <footer className={styles.issuer}>
            <Image className={styles.issuerLogo} src="/brand/hightech-logo-tight.png" alt={certificadoEmisor} width={455} height={195} sizes="92px" />
            <span className={styles.issuerRule} aria-hidden="true" />
            <p className={styles.issuerText}>
              <span>Folio {cert.folio}</span>
              <span className={styles.issuerDot} aria-hidden="true"> · </span>
              <span>Verificado en {truth.site.canonicalHost}</span>
            </p>
          </footer>
        </article>
        <p className={styles.note}>
          ¿Tienes una duda? Llámanos al{" "}
          <a href={`tel:${truth.contact.phoneE164}`}>{truth.contact.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
