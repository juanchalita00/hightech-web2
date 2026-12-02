import { DatasheetDownloads } from "@/components/DatasheetDownloads";
import { toneDatasheet } from "@/lib/datasheets";
import { lineaIrSpecs } from "@/lib/linea-ir-specs";
import { toneName } from "@/lib/tones";

export function AutomotiveToneDatasheets() {
  return (
    <div className="auto-tone-datasheets">
      <p className="eyebrow">Fichas técnicas</p>
      <ul>
        {lineaIrSpecs.map((tone) => {
          const sheet = toneDatasheet(tone.id, "auto");
          return (
            <li key={tone.id}>
              <span>Tono {toneName(tone.id)}</span>
              <a
                className="button button-secondary"
                href={sheet.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {sheet.label}
              </a>
            </li>
          );
        })}
      </ul>
      <DatasheetDownloads items={[{ kind: "auto", label: "Ficha de la Línea IR (PDF)" }]} />
    </div>
  );
}
