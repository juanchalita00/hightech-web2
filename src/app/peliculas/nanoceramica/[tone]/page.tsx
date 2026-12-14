import type { Metadata } from "next";
import { pageRobots } from "@/lib/deployment-env";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { DatasheetDownloads } from "@/components/DatasheetDownloads";
import { ProductCTA } from "@/components/ProductCTA";
import { ProductHero } from "@/components/ProductHero";
import { HightechTip } from "@/components/HightechTip";
import { FAQList } from "@/components/FAQList";
import { JsonLd } from "@/components/JsonLd";
import { JaliscoLawQuote } from "@/components/JaliscoLaw";
import { toneDatasheet, type LineaIrToneId } from "@/lib/datasheets";
import { getNanoProduct, release, truth } from "@/lib/truth";
import { toneName } from "@/lib/tones";
import { ogFor } from "@/lib/seo";

const toneCopy: Record<string, { headline: string; decision: string; light: string; where: string; whereNote: string; caution?: string; neighbors: string[] }> = {
  IR75: {
    headline: "El más claro. Deja pasar mucha luz.",
    decision: "Para quien quiere bajar el calor sin que el cristal se vea oscuro.",
    light: "Deja pasar cerca de tres cuartas partes de la luz.",
    where: "En casa, en negocio y en auto.",
    whereNote: "Es el tono más común al frente del auto.",
    neighbors: ["IR50"],
  },
  IR50: {
    headline: "Mucha luz, un paso más marcado que el 75.",
    decision: "Para quien quiere seguir viendo claro y notar un poco más el tono.",
    light: "Deja pasar 48% de la luz.",
    where: "En casa, en negocio y en auto.",
    whereNote: "En el auto, va en los cristales traseros.",
    neighbors: ["IR75", "IR35"],
  },
  IR35: {
    headline: "Un punto medio entre luz y privacidad.",
    decision: "Para quien quiere que se note el tono, sin irse al extremo.",
    light: "Deja pasar cerca de un tercio de la luz.",
    where: "En casa, en negocio y en auto.",
    whereNote: "En el auto, va en los cristales traseros y el medallón. Para los cristales delanteros te asesoramos según la visibilidad que quieras conservar.",
    neighbors: ["IR50", "IR15"],
  },
  IR15: {
    headline: "Se ve oscuro y da más privacidad de día.",
    decision: "Para quien prioriza que se vea menos hacia adentro.",
    light: "Deja pasar poca luz.",
    where: "En casa, en negocio y en auto.",
    whereNote: "Tú eliges en qué cristales lo quieres; en la guía de Jalisco encuentras las reglas para decidir con información.",
    neighbors: ["IR35", "IR5"],
  },
  IR5: {
    headline: "El más oscuro de la gama.",
    decision: "Para quien quiere la mayor privacidad de día.",
    light: "Deja pasar 3% de la luz.",
    where: "En casa, en negocio y en auto.",
    whereNote: "Tú eliges en qué cristales lo quieres; en la guía de Jalisco encuentras las reglas para decidir con información.",
    caution: "De noche, algunas personas batallan para ver hacia afuera. Es el único tono con este aviso.",
    neighbors: ["IR15"],
  },
};

type ToneExtra = { uses: string[]; look: string; faq: { question: string; answer: string };  };

const toneExtra: Record<string, ToneExtra> = {
  IR75: {
    uses: [
      "Casa y negocio, donde quieres conservar la claridad y una apariencia natural del cristal. Va bien en fachadas y torres.",
      "Auto: es el tono más común al frente.",
    ],
    look: "Es muy claro y puede verse ligeramente azulado, según el cristal y la luz.",
    faq: { question: "¿Cómo se ve el tono 75?", answer: "Es muy claro y prioriza la luz y una apariencia natural. Según el cristal y la luz, puede verse ligeramente azulado. Es el tono con menos privacidad de día de la gama." },
  },
  IR50: {
    uses: [
      "Casa y negocio, cuando quieres seguir viendo claro pero que el cristal tenga un tono más marcado que el 75.",
      "Auto: cristales traseros.",
    ],
    look: "Es claro y ligeramente entonado.",
    faq: { question: "¿Qué cambia del 50 al 75?", answer: "El 50 deja pasar 48% de la luz; el 75 deja pasar 75%. Se nota más el tono. La protección contra rayos UV e infrarrojos es la misma; lo que cambia es la luz y la privacidad de día." },
  },
  IR35: {
    uses: [
      "Casa y negocio, cuando buscas equilibrio entre luz, apariencia y privacidad de día.",
      "Auto: cristales traseros y medallón. Para los cristales delanteros te asesoramos según la visibilidad que quieras conservar.",
    ],
    look: "Es un tono equilibrado: se nota, sin irse al extremo.",
    faq: { question: "¿El 35 sirve si quiero privacidad?", answer: "Da algo de privacidad de día, sin cerrar tanto la luz. Si la privacidad es la prioridad, compara con el 15 y el 5." },
  },
  IR15: {
    uses: [
      "Casa y negocio, cuando la prioridad es que se vea menos hacia adentro durante el día.",
      "Auto: tú eliges en qué ventanas lo quieres; ve cómo se ve en el simulador.",
    ],
    look: "Es oscuro y da una privacidad de día marcada.",
    faq: { question: "¿El 15 oscurece mucho el espacio?", answer: "Deja pasar poca luz, así que el espacio se siente más cerrado. Si quieres conservar luz natural, te conviene comparar con el 35 o el 50." },
  },
  IR5: {
    uses: [
      "Casa y negocio, cuando quieres la mayor privacidad de día de la gama.",
      "Auto: tú eliges en qué ventanas lo quieres; ve cómo se ve en el simulador.",
    ],
    look: "Es el más oscuro y da la máxima privacidad de día. No lo recomendamos donde quieras luz natural.",
    faq: { question: "¿Para qué cristales no recomiendan el 5?", answer: "Para donde quieras luz natural, porque deja pasar muy poca. Tampoco es lo más cómodo para ver hacia afuera de noche. En esos casos te sugerimos un tono más claro." },
  },
};

const sharedFaq = [
  { question: "¿Me da privacidad de noche?", answer: "No. La privacidad depende de qué lado tiene más luz. De día se dificulta ver hacia adentro, pero de noche, con las luces interiores encendidas, el efecto se invierte y se ve desde afuera. En casa se complementa con cortinas." },
  { question: "¿Interfiere con el celular, el GPS o el wifi?", answer: "No. La nanocerámica no lleva metales, así que no interfiere con las señales de celular, GPS ni wifi." },
  { question: "¿Se decolora o se pone morada?", answer: "No. La nanocerámica no se decolora ni se pone morada con el tiempo." },
  { question: "¿Qué garantía tiene?", answer: "10 años por escrito en instalaciones interiores. Las instalaciones exteriores y los casos especiales se evalúan caso por caso y pueden tener otras condiciones." },
];

/** IR75 e IR5 sin foto: las de antes mostraban el logo de un cliente. Fer manda fotos después. */
const toneImages: Record<string, { src: string; width: number; height: number; natural?: boolean; alt?: string; caption?: string }> = {
  IR50: { src: "/images/nanoceramica/nano-proyecto-ir50-torre-v3.webp", width: 1600, height: 1549, natural: true },
  IR35: { src: "/images/nanoceramica/nano-proyecto-ir35-v2.webp", width: 1115, height: 1544 },
  IR15: { src: "/images/nanoceramica/nano-proyecto-ir15.webp", width: 1200, height: 1600 },
};

export function generateStaticParams() {
  return truth.nano.map((film) => ({ tone: film.id.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ tone: string }> }): Promise<Metadata> {
  const { tone } = await params;
  const film = getNanoProduct(tone);
  if (!film) return {};
  const copy = toneCopy[film.id];
  return {
    title: `Polarizado nanocerámico tono ${toneName(film.id)}`,
    description: `Tono ${toneName(film.id)} de la película nanocerámica HIGHTECH: ${copy.headline} Bloquea hasta 99% de los rayos UV y frena el calor del sol.`,
    alternates:{canonical:`/peliculas/nanoceramica/${tone.toLowerCase()}/`}, openGraph: ogFor(`/peliculas/nanoceramica/${tone.toLowerCase()}/`),
    robots: pageRobots(release.routes.tonePagesIndexable),
  };
}

export default async function TonePage({ params }: { params: Promise<{ tone: string }> }) {
  const { tone } = await params;
  const film = getNanoProduct(tone);
  if (!film) notFound();
  const copy = toneCopy[film.id];
  const img = toneImages[film.id];
  const extra = toneExtra[film.id];
  const name = toneName(film.id);
  const faqs = [extra.faq, ...sharedFaq];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "es-MX",
    mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };
  const specs: [string, string][] = [
    ["Luz visible que pasa (VLT)", `${film.vlt}%`],
    ["Rechazo infrarrojo", `${film.infraredRejection}%, medido a ${film.infraredWavelengthNm} nm`],
    ["Rayos UV", `Hasta ${film.uv}% de rechazo`],
  ];
  return (
    <>
      <ProductHero
        variant="nano"
        compact
        eyebrow="Nanocerámica"
        title={`Tono ${toneName(film.id)}. ${copy.headline}`}
        description={copy.decision}
        context={{ sourcePage: `/peliculas/nanoceramica/${tone}/`, product: film.id, tone: film.id }}
        facts={[
          { label: "Luz", value: copy.light },
          { label: "Rayos UV", value: "Bloquea hasta 99%" },
          { label: "Calor del sol", value: `Bloquea hasta ${film.tser}% del calor` },
        ]}
        image={img ? {
          src: img.src,
          width: img.width,
          height: img.height,
          portrait: !img.natural,
          natural: img.natural,
          alt: img.alt ?? `Proyecto real con película nanocerámica HIGHTECH en tono ${toneName(film.id)}.`,
          caption: img.caption ?? `Proyecto real · tono ${toneName(film.id)}`,
        } : undefined}
        secondary={<Link href="/peliculas/nanoceramica/" className="button button-secondary">Ver toda la gama <Icon name="arrow" size={18} /></Link>}
      />
      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <h2>{copy.where}</h2>
          <p>{copy.whereNote}</p>
          <p>
            La nanocerámica es una capa casi invisible que corta los rayos que calientan y los que decoloran, sin depender de que el cristal se vea negro.
            Oscurecer más no multiplica esa protección: suma privacidad y resta luz.
          </p>
          <HightechTip>
            {film.id === "IR5"
              ? "Es como manejar con lentes de sol muy oscuros ya de noche: el sol no está, y aun así cuesta ver el camino. Por eso conviene elegirlo sabiendo cuánta visibilidad quieres de noche."
              : "Un bloqueador transparente también protege la piel. Aquí pasa lo mismo: el tono se elige sobre todo por la luz y la privacidad que quieres."}
          </HightechTip>
          {copy.caution ? <p><strong>{copy.caution}</strong></p> : null}
        </div>
      </section>
      <section className="section section-alt">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <p className="eyebrow">Recomendado para</p>
          <h2>Dónde funciona mejor el tono {name}.</h2>
          <p>{extra.look}</p>
          <ul style={{ display: "grid", gap: ".6rem", paddingLeft: "1.2rem", margin: 0 }}>
            {extra.uses.map((use) => <li key={use}>{use}</li>)}
          </ul>
          <HightechTip>
            De día se dificulta ver hacia adentro. De noche, con las luces interiores encendidas, el efecto se invierte: la película no da privacidad nocturna.
          </HightechTip>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <p className="eyebrow">Cómo funciona</p>
          <h2>Cómo funciona la nanocerámica.</h2>
          <ul style={{ display: "grid", gap: ".6rem", paddingLeft: "1.2rem", margin: 0 }}>
            <li>Rechaza la radiación infrarroja, que es parte de lo que calienta al pasar por el cristal.</li>
            <li>No lleva metales, así que no interfiere con las señales de celular, GPS ni wifi.</li>
            <li>No se decolora ni se pone morada con el tiempo.</li>
          </ul>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <p className="eyebrow">Ficha</p>
          <h2>Datos del tono {name}.</h2>
          <div className="table-scroll">
            <table className="install-times install-times--specs">
              <caption className="sr-only">Datos técnicos del tono {name}</caption>
              <thead><tr><th>Dato</th><th>Valor</th></tr></thead>
              <tbody>
                {specs.map(([label, value]) => <tr key={label}><td>{label}</td><td>{value}</td></tr>)}
              </tbody>
            </table>
          </div>
          <DatasheetDownloads items={[toneDatasheet(film.id as LineaIrToneId, "casa"), toneDatasheet(film.id as LineaIrToneId, "auto")]} />
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <p className="eyebrow">Durabilidad y garantía</p>
          <h2>10 años por escrito en instalación interior.</h2>
          <p>
            La garantía escrita de la nanocerámica es de 10 años cuando se instala por el interior del cristal.
            Las instalaciones exteriores y los casos especiales se evalúan caso por caso y pueden tener otras condiciones.
            Consulta el detalle en <Link href="/garantias/">garantías</Link>.
          </p>
        </div>
      </section>
      {film.id === "IR15" ? (
        <section className="section section-alt" id="auto-ley">
          <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
            <p className="eyebrow">En el auto</p>
            <h2>El IR15 en tu auto.</h2>
            <p>El IR15 se ve oscuro. Cada quien lo pone en las ventanas que prefiere; muchos lo eligen atrás para más privacidad.</p>
            <p>Garantía de 10 años en la película nanocerámica interior.</p>
            <JaliscoLawQuote />
            <p>Tú eliges en qué ventanas lo quieres. Lee <Link href="/guias/polarizado-automotriz-jalisco/">la guía de Jalisco</Link> o prueba el tono en el <Link href="/automotriz/#tonos">simulador</Link>.</p>
          </div>
        </section>
      ) : null}
      <section className="section section-alt">
        <div className="container" style={{ display: "grid", gap: "1rem", maxWidth: "46rem" }}>
          <p className="eyebrow">Cuidados</p>
          <h2>Después de instalar, espera antes de limpiar.</h2>
          <ul style={{ display: "grid", gap: ".6rem", paddingLeft: "1.2rem", margin: 0 }}>
            <li>En el auto, no bajes los cristales durante 48 horas.</li>
            <li>El secado tarda de 15 a 30 días. Al inicio son normales las burbujas de agua y un aspecto opaco.</li>
            <li>Para limpiar usa un paño suave, sin amoníaco ni abrasivos.</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">Preguntas</p>
            <h2>Dudas sobre el tono {name}.</h2>
          </div>
          <FAQList items={faqs.map((f) => ({ question: f.question, answer: <p>{f.answer}</p> }))} />
        </div>
        <JsonLd data={faqSchema} />
      </section>
      <section className="section section-alt">
        <div className="container tone-neighbors">
          <div>
            <p className="eyebrow">Al lado</p>
            <h2>Comparar con el tono de junto ayuda a decidir la luz.</h2>
          </div>
          <div>
            {copy.neighbors.map((id) => (
              <Link href={`/peliculas/nanoceramica/${id.toLowerCase()}/`} key={id}>
                <strong>{id}</strong>
                <span>Ver este tono</span>
                <Icon name="arrow" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ProductCTA
        title={`¿El tono ${toneName(film.id)} encaja en tu cristal?`}
        text="Cuéntanos si es casa, negocio o auto, y cuánta luz quieres conservar."
        cta="WhatsApp"
        context={{ sourcePage: `/peliculas/nanoceramica/${tone}/`, product: film.id, tone: film.id }}
        secondaryHref="/peliculas/nanoceramica/"
        secondaryLabel="Comparar toda la gama"
      />
    </>
  );
}
