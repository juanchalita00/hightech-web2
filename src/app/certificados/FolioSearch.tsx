// OJO: este archivo también se usa en el 404 (cliente). No importes src/lib/certificados.ts aquí:
// metería content/certificados.json (nombres y folios) en el JavaScript del navegador.
import styles from "./certificados.module.css";

/** Tope de la casilla; el servidor rechaza más de 40 (FOLIO_MAX_LENGTH en src/lib/certificados.ts). */
const INPUT_MAX_LENGTH = 60;

type Props = {
  /** Lo que se buscó, para precargar la casilla. */
  defaultValue?: string;
  /** Mensaje amable cuando lo escrito no sirve (vacío o basura). */
  error?: "vacio" | "invalido" | null;
  /** id único si hay más de un buscador en la página. */
  id?: string;
};

export const folioSearchMessages = {
  vacio: "Escribe el folio. Lo encuentras en tu certificado, junto al código QR.",
  invalido: "Eso no parece un folio. Escríbelo como viene en tu certificado: empieza con HT.",
} as const;

/**
 * Buscador de folio. Es un form GET normal: funciona sin JavaScript.
 * /certificados/?folio=... → el servidor normaliza y redirige (307) a /certificados/<FOLIO>/.
 */
export function FolioSearch({ defaultValue = "", error = null, id = "folio" }: Props) {
  const hintId = `${id}-ayuda`;
  const errorId = `${id}-error`;
  return (
    <form className={styles.search} method="get" action="/certificados/" role="search" aria-label="Consultar un certificado">
      <label className={styles.searchLabel} htmlFor={id}>
        Escribe el folio de tu certificado
      </label>
      <p className={styles.searchHint} id={hintId}>
        Viene junto al código QR y empieza con HT.
      </p>
      <div className={styles.searchRow}>
        <input
          className={styles.searchInput}
          id={id}
          name="folio"
          type="text"
          defaultValue={defaultValue}
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          inputMode="text"
          enterKeyHint="search"
          maxLength={INPUT_MAX_LENGTH}
          aria-describedby={error ? `${errorId} ${hintId}` : hintId}
          aria-invalid={error ? true : undefined}
        />
        <button className={`button button-primary ${styles.searchButton}`} type="submit">
          Consultar
        </button>
      </div>
      {error ? (
        <p className={styles.searchError} id={errorId} role="alert">
          {folioSearchMessages[error]}
        </p>
      ) : null}
    </form>
  );
}
