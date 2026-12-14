import type { Metadata } from "next";
import { LocationLanding } from "@/components/LocationLanding";

export const metadata: Metadata = {
  alternates: { canonical: "/guadalajara/" },
  title: "Polarizado en Guadalajara, a domicilio",
  description: "Polarizado para casas, departamentos y negocios en Guadalajara: vamos a tu domicilio, sobre todo en Providencia. Película nanocerámica HIGHTECH, línea IR.",
};

export default function Page() {
  return <LocationLanding city="Guadalajara" />;
}
