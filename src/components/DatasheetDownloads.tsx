import { datasheets, securityDatasheetLabel } from "@/lib/datasheets";

type KindItem = { kind: "casa" | "auto" | "security"; label?: string; href?: never };
type HrefItem = { href: string; label: string; kind?: never };
type Item = KindItem | HrefItem;

const defaultLabel = {
  casa: datasheets.casa.label,
  auto: datasheets.auto.label,
  security: securityDatasheetLabel,
} as const;

function hrefFor(item: Item): string | null {
  if ("href" in item && item.href) return item.href;
  if (item.kind === "casa") return datasheets.casa.href;
  if (item.kind === "auto") return datasheets.auto.href;
  return datasheets.securityPdf;
}

export function DatasheetDownloads({
  items,
}: {
  items: Item[];
}) {
  const visible = items
    .map((item) => ({
      href: hrefFor(item),
      label: item.label ?? (item.kind ? defaultLabel[item.kind] : ""),
    }))
    .filter((item) => item.href && item.label);

  if (visible.length === 0) return null;

  return (
    <div className="datasheet-downloads">
      {visible.map((item, index) => (
        <a
          key={item.href}
          className={index === 0 ? "button button-primary" : "button button-secondary"}
          href={item.href!}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}
