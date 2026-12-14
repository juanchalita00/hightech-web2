/**
 * Ley de Jalisco citada literal (tomado de la ficha IR15 de auto de la rama boceto-portada-fichas, 23 nov 2026).
 * Textos copiados de los PDF de la biblioteca del Congreso de Jalisco:
 * Reglamento de la Ley de Movilidad, art. 59 fr. VIII, y Ley de Movilidad, art. 360 fr. IX.
 * No se agrega interpretación legal propia. Revisión de abogado pendiente (content/legal/abogado-pendiente.md).
 */
export const lawPdfLinks = {
  reglamento:
    "https://congresoweb.congresojal.gob.mx/BibliotecaVirtual/legislacion/Reglamentos/Documentos_PDF-Reglamentos/Reglamento%20de%20la%20Ley%20de%20Movilidad,%20Seguridad%20Vial%20y%20Transporte%20del%20Estado%20de%20Jalisco-230224.pdf",
  ley:
    "https://congresoweb.congresojal.gob.mx/BibliotecaVirtual/legislacion/Leyes/Documentos_PDF-Leyes/Ley%20de%20Movilidad,%20Seguridad%20Vial%20y%20Transporte%20del%20Estado%20de%20Jalisco-200826.pdf",
} as const;

export function JaliscoLawQuote() {
  return (
    <aside className="jalisco-info" id="ley" aria-label="Lo que dice la ley en Jalisco">
      <p><strong>Lo que dice la ley en Jalisco:</strong></p>
      <blockquote className="jalisco-quote">
        <p>«Parabrisas, medallones y vidrios en buen estado que permitan la visibilidad hacia el interior del vehículo; bajo ninguna circunstancia el parabrisas estará polarizado;»</p>
        <p>«Usar cristales polarizados u otros elementos que impidan totalmente la visibilidad hacia el interior del vehículo, o polarizado de cualquier intensidad en el parabrisas del vehículo;»</p>
      </blockquote>
      <p className="jalisco-cite">
        <a href={lawPdfLinks.reglamento} target="_blank" rel="noopener noreferrer">Reglamento art. 59 fr. VIII</a>
        {" / "}
        <a href={lawPdfLinks.ley} target="_blank" rel="noopener noreferrer">Ley art. 360 fr. IX</a>
      </p>
    </aside>
  );
}

export function JaliscoLaw() {
  return (
    <section className="section jalisco-law" id="lo-que-dice-la-ley">
      <div className="container">
        <JaliscoLawQuote />
      </div>
    </section>
  );
}
