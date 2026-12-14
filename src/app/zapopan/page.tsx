import type { Metadata } from "next";
import { LocationLanding } from "@/components/LocationLanding";
import { ogFor } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/zapopan/" }, openGraph: ogFor("/zapopan/"),
  title: "Polarizado en Zapopan: autos y casas",
  description: "Polarizado de autos en nuestro taller de Jardines Vallarta, Zapopan, con cita. Para casa y negocio vamos a tu domicilio: Puerta de Hierro, Valle Real y más.",
};

export default function Page() {
  return <LocationLanding city="Zapopan" />;
}
