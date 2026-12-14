import type { Metadata } from "next";
import { LocationLanding } from "@/components/LocationLanding";
import { ogFor } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/guadalajara/" }, openGraph: ogFor("/guadalajara/"),
  title: "Polarizado en Guadalajara",
  description: "Polarizado para casas, departamentos y negocios en Guadalajara: vamos a tu domicilio, sobre todo en Providencia. Película nanocerámica HIGHTECH, línea IR.",
};

export default function Page() {
  return <LocationLanding city="Guadalajara" />;
}
