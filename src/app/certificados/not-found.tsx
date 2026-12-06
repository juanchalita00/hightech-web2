import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { truth } from "@/lib/truth";
import { FolioBuscado } from "./FolioBuscado";
import styles from "./certificados.module.css";

// Pantalla para un folio que no existe o está mal escrito. Responde 404 y trae el buscador precargado.
export default function CertificadoNoEncontrado() {
  return (
    <section className={styles.page}>
      <div className={styles.wrap}>
        <p className={`eyebrow ${styles.kicker}`}>Validación de certificado</p>
        <div className={`${styles.card} ${styles.body}`}>
          <span className={styles.missIcon} aria-hidden="true">
            <Icon name="message" size={28} />
          </span>
          <h1 className={styles.missTitle}>No encontramos un certificado con este folio</h1>
          <p className={styles.missText}>Revisa que el folio esté bien escrito, letra por letra y número por número.</p>
          <FolioBuscado />
          <p className={`${styles.missText} ${styles.missHelp}`}>¿Sigue sin salir? Escríbenos y lo revisamos contigo.</p>
          <div className={styles.actions}>
            <WhatsAppCTA
              label="Escríbenos por WhatsApp"
              context={{ sourcePage: "/certificados/", product: "un certificado del curso" }}
              position="NOT_FOUND"
              appearance="plain"
              className="button button-secondary"
            />
            <a className="button button-secondary" href={`tel:${truth.contact.phoneE164}`}>
              Llamar al {truth.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
