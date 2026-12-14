import { peso, prices } from "@/lib/public-facts";

/**
 * Filas de precios «desde». Una sola fuente para portada, residencial, comercial y ciudades.
 * Casa y negocio: + IVA (hightech_precios, incluye_iva = false). Auto: sin dato de IVA, solo «desde».
 */
export const homePriceRows = [
  { label: "Nanocerámica IR5, IR15, IR35 e IR50", price: `${peso(prices.nanoFrom)} por m²`, vat: true },
  { label: "Nanocerámica IR75", price: `${peso(prices.nanoIr75From)} por m²`, vat: true },
  { label: "Plata Reflex y esmerilado", price: `${peso(prices.architectureFrom)} por m²`, vat: true },
] as const;

export const autoPriceRows = [
  { label: "Auto, laterales y medallón", price: peso(prices.autoFrom) },
  { label: "Parabrisas completo", price: peso(prices.windshieldFrom) },
] as const;

export const projectMinimumText = `Mínimo de proyecto ${peso(prices.projectMinimum)} + IVA.`;
