import type { Metadata } from "next";
import Link from "next/link";
import { ProductCTA } from "@/components/ProductCTA";
import { HightechTip } from "@/components/HightechTip";
import { ogFor } from "@/lib/seo";
import { warranties } from "@/lib/public-facts";

export const metadata: Metadata = {
  alternates: { canonical: "/garantias/" }, openGraph: ogFor("/garantias/"),
  title: "Garantías de polarizado",
  description: "Nanocerámica y automotriz, 10 años. Películas de seguridad, 5 o 10 años según la película. Hightech Polarizados. Instalamos en Zapopan y Guadalajara.",
};

const rows = [
  ["Nanocerámica en casa o negocio", warranties.nano],
  ["Nanocerámica automotriz", warranties.nano],
  ["Plata Reflex", warranties.plataReflex],
  ["Película de seguridad", warranties.security],
  ["Esmerilado y película exterior", warranties.exterior],
];

export default function Page() {
  return (
    <>
      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1.25rem", maxWidth: "46rem" }}>
          <p className="eyebrow">Garantías</p>
          <h1>Plazos de la película instalada.</h1>
          <p>La garantía cubre la película que instalamos, por el plazo de su línea. El cristal, un golpe o un mal uso quedan fuera.</p>
          <div className="table-scroll">
          <table className="install-times">
            <caption className="sr-only">Plazos de garantía</caption>
            <thead><tr><th>Línea</th><th>Plazo</th></tr></thead>
            <tbody>
              {rows.map(([line, term]) => <tr key={line}><td>{line}</td><td>{term}</td></tr>)}
            </tbody>
          </table>
          </div>
          <HightechTip>
            Es como la garantía de un electrodoméstico: cubre el producto por un plazo, no cualquier cosa que le pase en la casa.
          </HightechTip>
          <p>Película inteligente y otros acabados se confirman en la cotización de ese trabajo.</p>
          <p><Link className="button button-primary" href="/contacto/#cotizar">Cotizar</Link></p>
        </div>
      </section>
      <ProductCTA
        title="Si ya tienes una instalación y quieres revisar la garantía, escríbenos."
        text="Con la fecha y una foto del cristal alcanzamos a ubicar el trabajo."
        cta="WhatsApp"
        context={{ sourcePage: "/garantias/" }}
      />
    </>
  );
}
