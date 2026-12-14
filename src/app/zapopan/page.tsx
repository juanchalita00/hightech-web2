import type { Metadata } from "next";
import { LocationLanding } from "@/components/LocationLanding";

export const metadata: Metadata = {
  alternates: { canonical: "/zapopan/" },
  title: "Polarizado en Zapopan, taller en Jardines Vallarta",
  description: "Polarizado de autos en nuestro taller de Jardines Vallarta, Zapopan, con cita. Para casa y negocio vamos a tu domicilio: Puerta de Hierro, Valle Real y más.",
};

export default function Page() {
  return <LocationLanding city="Zapopan" />;
}
