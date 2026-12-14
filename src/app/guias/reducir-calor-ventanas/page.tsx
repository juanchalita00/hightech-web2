import type { Metadata } from "next";
import { GuideHero } from "@/components/GuideHero";
import { ProductCTA } from "@/components/ProductCTA";
import { HightechTip } from "@/components/HightechTip";
import { peso, prices } from "@/lib/public-facts";
import { ogFor } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/guias/reducir-calor-ventanas/" }, openGraph: ogFor("/guias/reducir-calor-ventanas/"),
  title: "Cómo bajar el calor de las ventanas",
  description: "El calor entra con el sol, no solo por un tono claro. La película nanocerámica frena el calor del sol y deja pasar la luz que elijas. Así se decide.",
};

export default function Page() {
  return (
    <>
      <GuideHero eyebrow="Guía · Calor" title="El calor entra por el cristal, aunque se vea claro." description="Si la sala se pone pesada a las tres de la tarde, el primer paso no es oscurecerla. Es cortar el calor del sol y decidir después cuánta luz quieres." category="Calor" ctaHref="/residencial/" ctaLabel="Ver polarizado para casa" />
      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <HightechTip>Es el calor que sientes en la piel junto a una ventana con sol, o el asiento de piel que quema cuando dejas el auto estacionado. La película trabaja sobre ese calor.</HightechTip>
          <p>Miramos hacia dónde da la ventana, el tipo de vidrio y si quieres seguir viendo el jardín. Un tono 75 ya baja ese calor. Uno más oscuro suma privacidad y un poco más de protección total.</p>
          <p>En casa, la nanocerámica parte de {peso(prices.nanoFrom)} + IVA por metro cuadrado; el IR75, de {peso(prices.nanoIr75From)} + IVA. Plata Reflex y esmerilado, de {peso(prices.architectureFrom)} + IVA. El mínimo de proyecto es de {peso(prices.projectMinimum)} <span className="price-vat">+ IVA</span>.</p>
        </div>
      </section>
      <ProductCTA title="Mándanos una foto de la ventana que más calienta." text="Con eso vemos si el siguiente paso es nanocerámica, un tono o también seguridad." cta="WhatsApp" context={{ sourcePage: "/guias/reducir-calor-ventanas/", problem: "heat" }} secondaryHref="/peliculas/nanoceramica/" secondaryLabel="Ver nanocerámica" />
    </>
  );
}
