import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { truth } from "@/lib/truth";
import { FolioBuscado } from "./FolioBuscado";
import styles from "./certificados.module.css";

// Pantalla para un folio que no existe o está mal escrito (y para /certificados/ sin folio). Responde 404.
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
          <p className={styles.missText}>¿Sigue sin salir? Escríbenos y lo revisamos contigo.</p>
          <FolioBuscado className={styles.typed} />
          <div className={styles.actions}>
            <WhatsAppCTA
              label="Escríbenos por WhatsApp"
              context={{ sourcePage: "/certificados/", product: "un certificado del curso" }}
              position="NOT_FOUND"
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
