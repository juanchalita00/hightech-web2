import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PriceBlock } from "@/components/PriceBlock";
import { ReviewStars } from "@/components/ReviewStars";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { getNanoProduct } from "@/lib/truth";
import {
  locationBusinessSchema,
  locationFaqSchema,
  locationFaqs,
  zoneExamples,
  type ServiceCity,
} from "@/lib/location-pages";
import { addressLine, hoursLabel, installNote, installTimes, peso, phoneDisplay, prices, waitingCopy } from "@/lib/public-facts";
import { homePriceRows, projectMinimumText } from "@/lib/price-rows";
import { getReviewExcerpts, reviewDate } from "@/lib/review-excerpts";
import { truth } from "@/lib/truth";

/*
 * Páginas de ciudad (se quedan por decisión de Fer; el curso dice una página por tema).
 * Cada una con contenido propio. Medición de texto repetido: /workspace/hightech/union-web-2026-12/qa/ciudades-repetido.txt
 */

function CityFaq({ city }: { city: ServiceCity }) {
  return (
    <div className="city-faq">
      {locationFaqs[city].map((item) => (
        <article key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </article>
      ))}
    </div>
  );
}

function CityReview({ author }: { author: string }) {
  const [review] = getReviewExcerpts([author]);
  return (
    <blockquote>
      <p>{review.excerpt}</p>
      <footer>
        <cite>{review.author}</cite>
        {typeof review.rating === "number" ? <> <ReviewStars rating={review.rating} /></> : null}
        {review.publishedAt ? <span> {reviewDate(review.publishedAt)}</span> : null}
        {" "}
        <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer">Ver en Google</a>
      </footer>
    </blockquote>
  );
}

function ZapopanPage() {
  const wa = { sourcePage: "/zapopan/" };
  return (
    <>
      <section className="section location-hero">
        <div className="container location-hero-grid">
          <div>
            <p className="eyebrow">Zapopan, Jalisco</p>
            <h1>Polarizado en Zapopan, con taller en Jardines Vallarta.</h1>
            <p>Tu auto se polariza en nuestro taller de Tomás Mann 5348. A tu casa o a tu negocio en Zapopan, vamos nosotros.</p>
            <div className="hero-actions">
              <WhatsAppCTA label="Cotiza por WhatsApp" context={wa} position="HERO" />
            </div>
          </div>
          <div className="nap-block location-points">
            <strong>{addressLine}</strong>
            <span>{hoursLabel}</span>
            <a href={`tel:${truth.contact.phoneE164}`}>{phoneDisplay}</a>
            <a href={truth.contact.mapsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar en Google Maps</a>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="taller">
        <div className="container">
          <div className="section-heading section-heading-split">
            <div>
              <p className="eyebrow">El taller</p>
              <h2>Cuánto tarda tu auto en el taller.</h2>
            </div>
            <p>{waitingCopy}</p>
          </div>
          <div className="table-scroll">
            <table className="install-times">
              <caption className="sr-only">Tiempos en el taller de Zapopan</caption>
              <thead><tr><th>Trabajo</th><th>Tiempo</th></tr></thead>
              <tbody>
                {installTimes.map((row) => <tr key={row.job}><td>{row.job}</td><td>{row.time}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="install-times-note">{installNote}</p>
          <p><Link className="text-link text-link-strong" href="/automotriz/">Ver polarizado para auto <Icon name="arrow" size={17} /></Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container location-ir">
          <div className="section-heading">
            <p className="eyebrow">Casa y negocio en Zapopan</p>
            <h2>Puerta de Hierro, Valle Real, Andares y más.</h2>
          </div>
          <p>{zoneExamples.Zapopan} También vamos al resto del municipio.</p>
          <p>Para tu casa o tu negocio no tienes que venir al taller. Mándanos fotos y medidas, y agendamos la instalación en tu domicilio.</p>
          <p><Link className="text-link text-link-strong" href="/residencial/">Ver polarizado para casa <Icon name="arrow" size={17} /></Link></p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Precios</p>
            <h2>Precios desde, en Zapopan.</h2>
          </div>
          <PriceBlock
            title="Casa y negocio"
            rows={homePriceRows}
            footnote={projectMinimumText}
          />
          <p>Auto: laterales y medallón desde {peso(prices.autoFrom)}.</p>
        </div>
      </section>

      <section className="section">
        <div className="container location-review">
          <div className="section-heading">
            <p className="eyebrow">Una reseña</p>
            <h2>Lo que dice una clienta en Google.</h2>
          </div>
          <CityReview author="Valeria Garnica" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Preguntas de Zapopan</p>
            <h2>Sobre el taller.</h2>
          </div>
          <CityFaq city="Zapopan" />
          <p className="location-sibling">
            <Link className="text-link text-link-strong" href="/guadalajara/">¿Estás en Guadalajara? <Icon name="arrow" size={17} /></Link>
          </p>
        </div>
      </section>
    </>
  );
}

function GuadalajaraPage() {
  const wa = { sourcePage: "/guadalajara/" };
  const ir5 = getNanoProduct("IR5");
  return (
    <>
      <section className="section location-hero">
        <div className="container location-hero-grid">
          <div>
            <p className="eyebrow">Guadalajara, Jalisco</p>
            <h1>Polarizado en Guadalajara: vamos a tu casa o negocio.</h1>
            <p>Llegamos con la película a tu domicilio en Guadalajara. Donde más trabajamos es en Providencia.</p>
            <div className="hero-actions">
              <WhatsAppCTA label="Cotiza por WhatsApp" context={wa} position="HERO" />
            </div>
          </div>
          <ul className="location-points">
            <li><Icon name="home" size={16} />Casas y departamentos: instalamos en tu domicilio.</li>
            <li><Icon name="building" size={16} />Oficinas, locales y showrooms.</li>
            <li><Icon name="car" size={16} />Autos: en el taller de Zapopan, con cita.</li>
          </ul>
        </div>
      </section>

      {/* Caso real: showroom de autos en Guadalajara con IR5 (texto de la ficha IR5 en producción, commit 3656e24; sin nombrar a la empresa). */}
      <section className="section section-alt">
        <div className="container location-case">
          <figure>
            <div className="location-case-photo">
              <Image
                src="/images/galeria/comercial-showroom-ventanal-terminado-800.webp"
                alt="Ventanal de un showroom de autos con la película ya instalada."
                fill
                sizes="(min-width: 900px) 30rem, calc(100vw - 2rem)"
              />
            </div>
          </figure>
          <div>
            <p className="eyebrow">Un trabajo en Guadalajara</p>
            <h2>El ventanal de un showroom de autos, con el tono más oscuro.</h2>
            <p>Pusimos película nanocerámica HIGHTECH, tono IR5, en los ventanales de un showroom de autos.</p>
            {ir5 ? <p>El IR5 deja pasar {ir5.vlt}% de la luz. De día, desde la calle cuesta ver hacia adentro.</p> : null}
            <p><Link className="text-link text-link-strong" href="/peliculas/nanoceramica/ir5/">Ver el tono IR5 <Icon name="arrow" size={17} /></Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container location-ir">
          <div className="section-heading">
            <p className="eyebrow">Cómo cotizamos</p>
            <h2>Sin salir de Guadalajara.</h2>
          </div>
          <ol className="location-steps">
            <li>Nos mandas fotos de tus ventanas.</li>
            <li>Nos dices las medidas aproximadas, de qué lado da el sol y tu colonia.</li>
            <li>Te mandamos la cotización y agendamos el día.</li>
          </ol>
          <p>Para negocios en Guadalajara: <Link href="/comercial/">polarizado comercial</Link>.</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p>Casa o negocio: desde {peso(prices.nanoFrom)} + IVA por m². <Link href="/residencial/#precios">Ver todos los precios</Link>.</p>
        </div>
      </section>

      <section className="section">
        <div className="container location-review">
          <div className="section-heading">
            <p className="eyebrow">Reseña en Google</p>
            <h2>Así nos calificó un cliente.</h2>
          </div>
          <CityReview author="Miguel Tiongson" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Preguntas de Guadalajara</p>
            <h2>Antes de pedir tu cotización.</h2>
          </div>
          <CityFaq city="Guadalajara" />
          <p className="location-sibling">
            <Link className="text-link text-link-strong" href="/zapopan/">El taller está en Zapopan <Icon name="arrow" size={17} /></Link>
          </p>
        </div>
      </section>
    </>
  );
}

export function LocationLanding({ city }: { city: ServiceCity }) {
  return (
    <>
      <JsonLd data={locationBusinessSchema()} />
      <JsonLd data={locationFaqSchema(city)} />
      {city === "Zapopan" ? <ZapopanPage /> : <GuadalajaraPage />}
    </>
  );
}
