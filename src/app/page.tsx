import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ReviewStars } from "@/components/ReviewStars";
import { ServiceAreaLinks } from "@/components/ServiceAreaLinks";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { airportName, brandName, googleProfile, peso, prices, responsePromise, warranties } from "@/lib/public-facts";
import { getReviewExcerpts, reviewDate } from "@/lib/review-excerpts";
import { truth } from "@/lib/truth";
import styles from "./portada.module.css";
import { ogFor } from "@/lib/seo";

/*
 * Portada. Viene de la portada de la rama boceto-portada-fichas (Fer, 19 a 25 nov 2026) con los cambios del brief del 13 dic 2026:
 * marca «Hightech Polarizados», precios de hightech_precios, sin claims sin fuente, sin fotos de clientes identificables.
 * Titular y title: consultas reales de Search Console (11 sep a 10 dic 2026), ver REPORTE-CLAUDE.md.
 */
export const metadata: Metadata = {
  title: { absolute: `Polarizado en Guadalajara y Zapopan | ${brandName}` },
  description: "Polarizado para autos, casas y negocios en Guadalajara y Zapopan. Película nanocerámica HIGHTECH: menos calor y tú eliges el tono. Cotiza por WhatsApp.",
  alternates: { canonical: "/" }, openGraph: ogFor("/"),
};

const wa = { sourcePage: "/" } as const;
const ctaLabel = "Cotiza por WhatsApp";

/** Fotos reales del repo, sin caras, sin casas reconocibles ni logos de clientes. */
const workPhotos = [
  {
    src: "/images/galeria/residencial-atardecer-ventanal-800.webp",
    alt: "Ventanal de una casa al atardecer, con vista a la ciudad.",
    caption: "Casa",
  },
  {
    src: "/images/galeria/comercial-terraza-fachada-800.webp",
    alt: "Fachada de cristal con terraza en un inmueble comercial con película instalada.",
    caption: "Negocio",
  },
  {
    src: "/images/galeria/auto-sedan-rojo-lateral-1-800.webp",
    alt: "Sedán rojo con película en los cristales laterales.",
    caption: "Auto",
  },
] as const;

export default function HomePage() {
  const reviews = getReviewExcerpts();
  const perfilGoogle = reviews[0]?.sourceUrl ?? truth.contact.mapsUrl;

  return (
    <div className={styles.page}>
      {/* 1. HERO */}
      <section className={styles.hero} aria-labelledby="hero-titulo">
        <div className={styles.shell}>
          <div>
            <span className={styles.sunRule} aria-hidden="true" />
            <p className={styles.kicker}>Casa, negocio y auto · {brandName}</p>
            <h1 id="hero-titulo">Polarizado para autos y casas en Guadalajara y Zapopan.</h1>
            <p className={styles.heroText}>
              Menos calor, sin quedarte a oscuras. Le ponemos película a tus cristales para que entre menos calor. Tú eliges qué tan claro queda.
            </p>
            <p className={styles.brandLine}>Película nanocerámica HIGHTECH, línea IR: frena el calor del sol que no se ve.</p>
            <div className={styles.ctaRow}>
              <WhatsAppCTA label={ctaLabel} context={wa} position="HERO" appearance="plain" className={styles.cta} />
            </div>
          </div>
          <ul className={styles.trust} aria-label="Datos de confianza">
            <li><Icon name="check" size={18} /> +{googleProfile.count} reseñas en Google</li>
            <li><Icon name="check" size={18} /> Taller en Jardines Vallarta, Zapopan</li>
          </ul>
        </div>
      </section>

      {/* 2. EL PROBLEMA. Frases reales del boceto (base de conocimiento). */}
      <section className={styles.sectionAlt} aria-labelledby="problema-titulo">
        <div className={styles.shell}>
          <h2 id="problema-titulo">¿Te pasa esto?</h2>
          <div className={styles.quotes}>
            <div className={styles.quoteGroup}>
              <h3><Icon name="home" size={20} /> En casa o en el negocio</h3>
              <ul className={styles.quoteList}>
                <li>Mi casa parece horno</li>
                <li>El aire no alcanza</li>
                <li>El vecino me ve</li>
                <li>El sol daña mis muebles</li>
                <li>Reflejo en la tele</li>
              </ul>
            </div>
            <div className={styles.quoteGroup}>
              <h3><Icon name="car" size={20} /> En el auto</h3>
              <ul className={styles.quoteList}>
                <li>Mi carro se calienta mucho</li>
                <li>El sol me quema al manejar</li>
                <li>Los asientos hierven cuando me subo</li>
                <li>Quiero privacidad</li>
                <li>No quiero multas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EL MECANISMO. Nombre: Fer, 20 nov 2026. */}
      <section className={styles.section} aria-labelledby="diagnostico-titulo">
        <div className={styles.shell}>
          <p className={styles.kicker}>Diagnóstico Hightech del Cristal</p>
          <h2 id="diagnostico-titulo">Primero vemos qué te molesta. Después, la película.</h2>
          <p className={styles.lead}>No empezamos por el catálogo. Empezamos por tu molestia y por tu vidrio. Luego sale el tono.</p>
          <ol className={styles.steps}>
            <li>
              <h3>Nos cuentas</h3>
              <p>Qué te molesta. Nos mandas fotos del cristal o el modelo de tu auto.</p>
            </li>
            <li>
              <h3>Revisamos</h3>
              <p>El cristal y cómo usas el espacio o el auto.</p>
            </li>
            <li>
              <h3>Te recomendamos</h3>
              <p>El tono y la película, con tu cotización.</p>
            </li>
            <li>
              <h3>Instalamos</h3>
              <p>En tu casa o negocio. El auto, en el taller con cita.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ESPECIALISTAS POR ÁREA. Confirmado por Fer, 19 y 23 nov 2026. */}
      <section className={styles.sectionAlt} aria-labelledby="especialistas-titulo">
        <div className={styles.shell}>
          <p className={styles.kicker}>Especialistas por área</p>
          <h2 id="especialistas-titulo">Casa y negocio por un lado. Auto por otro.</h2>
          <p className={styles.lead}>Cada instalador se forma con la película de su área. No se mezclan.</p>
          <div className={styles.specialties}>
            <div className={styles.specialty}>
              <h3><Icon name="home" size={20} /> Casa y negocio</h3>
              <p>Instaladores de residencial, formados para la película de esa área.</p>
              <figure className={styles.figure}>
                <div className={`${styles.photo} ${styles.photoPortrait}`}>
                  <Image
                    src="/images/galeria/casa-ir50.webp"
                    alt="Interior de un departamento con película nanocerámica IR50 en las ventanas, junto a plantas."
                    fill
                    sizes="(min-width: 900px) 28rem, calc(100vw - 2rem)"
                  />
                </div>
                <figcaption>Trabajo residencial con película IR50.</figcaption>
              </figure>
            </div>
            <div className={styles.specialty}>
              <h3><Icon name="car" size={20} /> Auto</h3>
              <p>Instaladores de automotriz, formados para la película de auto.</p>
              <p>El auto se trabaja en el taller, con cita.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BENEFICIOS. UV 99%: content/claims.json (aprobado con contexto). */}
      <section className={styles.section} aria-labelledby="beneficios-titulo">
        <div className={`${styles.shell} ${styles.benefitsGrid}`}>
          <div>
            <p className={styles.kicker}>En qué se nota</p>
            <h2 id="beneficios-titulo">Entra menos calor. La luz la eliges tú.</h2>
            <p className={styles.bigFigure}>
              <span className={styles.bigNumber}>99%</span>
              <span className={styles.bigCaption}>de los rayos UV bloqueados, en los cinco tonos.</span>
            </p>
            <p className={styles.context}>Son los rayos que queman la piel y decoloran los muebles. Dato de la ficha técnica.</p>
          </div>
          <ul className={styles.benefitList}>
            <li>
              <Icon name="sun" size={24} />
              <div>
                <h3>Frena el calor que no se ve</h3>
                <p>Es el calor infrarrojo del sol. Todos los tonos lo frenan, también el más claro.</p>
              </div>
            </li>
            <li>
              <Icon name="message" size={24} />
              <div>
                <h3>Tu celular sigue con señal</h3>
                <p>La película no lleva metales. No interfiere con el celular ni con el wifi.</p>
              </div>
            </li>
            <li>
              <Icon name="privacy" size={24} />
              <div>
                <h3>Tú eliges qué tan claro u oscuro</h3>
                <p>Cinco tonos: del 75, el más claro, al 5, el más oscuro.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* 5. PRUEBA. Aeropuerto: Fer, 19 nov 2026, y web en producción. Reseñas: recortes literales de content/google-reviews.json. */}
      <section className={styles.sectionAlt} aria-labelledby="prueba-titulo">
        <div className={styles.shell}>
          <p className={styles.kicker}>Dónde ya está instalada</p>
          <h2 id="prueba-titulo">Ya está en el {airportName}.</h2>
          <div className={styles.proofGrid}>
            <figure className={styles.figure}>
              <div className={styles.photo}>
                <Image
                  src="/images/projects/airport-authority.webp"
                  alt="Pasillo de cristal junto a la plataforma del Aeropuerto Internacional de Guadalajara, al atardecer."
                  fill
                  sizes="(min-width: 1200px) 44rem, calc(100vw - 2rem)"
                />
              </div>
              <figcaption>Un pasillo de cristal junto a la plataforma, en operación continua. <Link href="/proyectos/aeropuerto-internacional-de-guadalajara/">Ver el caso</Link></figcaption>
            </figure>
            <div>
              <div className={styles.reviewCount}>
                <span className="google-review-headline-stars" role="img" aria-label="5 de 5 estrellas">★★★★★</span>
                <strong>+{googleProfile.count}</strong>
                <span>reseñas en Google, al 15 de octubre de 2026.</span>
              </div>
              <p><a href={perfilGoogle}>Ver las reseñas en Google</a></p>
            </div>
          </div>
          <div className={styles.reviews}>
            {reviews.map((r) => (
              <figure className={styles.review} key={r.author}>
                <blockquote>{r.excerpt}</blockquote>
                <figcaption>
                  <div className={styles.reviewHead}>
                    <strong>{r.author}</strong>
                    {typeof r.rating === "number" ? <ReviewStars rating={r.rating} /> : null}
                  </div>
                  {r.publishedAt ? <span>{reviewDate(r.publishedAt)}</span> : null}
                  {" "}<a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">Ver en Google</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. QUIÉNES SOMOS. Taller y horario: public-facts.ts. */}
      <section className={styles.section} aria-labelledby="nosotros-titulo">
        <div className={`${styles.shell} ${styles.aboutGrid}`}>
          <div>
            <p className={styles.kicker}>Quiénes somos</p>
            <h2 id="nosotros-titulo">{brandName}.</h2>
            <p className={styles.aboutLead}>Instalamos película nanocerámica HIGHTECH, línea IR, en Zapopan y Guadalajara.</p>
            <p className={styles.aboutText}>
              Ventanas de casa, negocio y auto. Tenemos especialistas en casa y negocio, y especialistas en auto.
            </p>
            <p className={styles.aboutMore}>
              <Link href="/nosotros/" className={styles.aboutMoreLink}>
                Conoce más sobre nosotros <Icon name="arrow" size={16} />
              </Link>
            </p>
          </div>
          <div className={styles.factsCard}>
            <dl className={styles.facts}>
              <div>
                <dt>Taller</dt>
                <dd>Tomás Mann 5348, Jardines Vallarta, Zapopan</dd>
                <dd><a href={truth.contact.mapsUrl}>Ver en Google Maps</a></dd>
              </div>
              <div>
                <dt>Horario</dt>
                <dd>Lunes a sábado, de 10:00 a 19:00</dd>
                <dd>Domingo cerrado</dd>
              </div>
              <div>
                <dt>Atención</dt>
                <dd>{responsePromise}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Trabajos reales. Fotos del repo, sin casas reconocibles ni logos de clientes. */}
      <section className={styles.sectionAlt} aria-labelledby="escala-titulo">
        <div className={styles.shell}>
          <h2 id="escala-titulo">Desde un proyecto chico en tu casa hasta proyectos grandes</h2>
          <ul className={styles.workPhotos}>
            {workPhotos.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <div className={styles.photo}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 800px) 22rem, 46vw" />
                  </div>
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className={styles.aboutMore}>
            <Link href="/galeria/" className={styles.aboutMoreLink}>
              Ver la galería <Icon name="arrow" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* 7. OBJECIONES. Base de conocimiento §10. */}
      <section className={styles.section} aria-labelledby="objeciones-titulo">
        <div className={styles.shell}>
          <p className={styles.kicker}>Lo que nos preguntan antes de decidir</p>
          <h2 id="objeciones-titulo">Tres dudas, de frente.</h2>

          <div className={styles.objection}>
            <h3>«¿Es caro?»</h3>
            <p>No es polarizado tradicional. Algo que no resuelve el calor sale más caro, porque luego hay que quitarlo y poner otro.</p>
            <p><a href="#precios">Ver precios desde</a></p>
          </div>

          <div className={styles.objection} id="multa">
            <h3>«¿Y si me multan?»</h3>
            <p>En el parabrisas lo más común es el IR75, que es muy claro.</p>
            <p>El texto de la ley está en la <Link href="/guias/polarizado-automotriz-jalisco/#ley">guía de Jalisco</Link>.</p>
          </div>

          <div className={styles.objection}>
            <h3>«Me cotizaron la mitad»</h3>
            <p>Pregunta qué película y qué garantía te ofrecen. No todos los nanocerámicos rinden igual.</p>
            <p>Compara dos cosas: cuánto calor bloquea la película según su ficha, y la garantía por escrito.</p>
          </div>
        </div>
      </section>

      {/* 8. PRECIOS Y GARANTÍA. Origen: hightech_precios (13 dic 2026). Casa: + IVA. Auto: sin dato de IVA. */}
      <section className={styles.sectionAlt} aria-labelledby="precios-titulo" id="precios">
        <div className={styles.shell}>
          <p className={styles.kicker}>Precios y garantía</p>
          <h2 id="precios-titulo">Cuánto cuesta.</h2>
          <div className={styles.priceGrid}>
            <div className={styles.priceBlock}>
              <h3><Icon name="home" size={22} /> Casa y negocio</h3>
              <span className={styles.from}>Desde {peso(prices.nanoFrom)} <span className={styles.plusIva}>+ IVA</span></span>
              <p>Nanocerámica IR5, IR15, IR35 e IR50, por m².</p>
              <p>Nanocerámica IR75: desde {peso(prices.nanoIr75From)} <span className={styles.plusIva}>+ IVA</span> por m².</p>
              <p>Plata Reflex y esmerilado: desde {peso(prices.architectureFrom)} <span className={styles.plusIva}>+ IVA</span> por m².</p>
              <p className={styles.small}>Mínimo por proyecto: {peso(prices.projectMinimum)} <span className={styles.plusIva}>+ IVA</span>.</p>
            </div>
            <div className={styles.priceBlock}>
              <h3><Icon name="car" size={22} /> Auto</h3>
              <span className={styles.from}>Desde {peso(prices.autoFrom)}</span>
              <p>Película nanocerámica HIGHTECH, línea IR. Laterales y medallón. Parabrisas desde {peso(prices.windshieldFrom)}.</p>
              <p className={styles.small}>Aceptamos todos los métodos de pago.</p>
            </div>
          </div>

          <h3 style={{ marginTop: "2.5rem" }}>Garantía por escrito</h3>
          <ul className={styles.warranty}>
            <li><span>Nanocerámica interior</span><strong>{warranties.nano}</strong></li>
            <li><span>Plata Reflex</span><strong>{warranties.plataReflex}</strong></li>
            <li><span>Esmerilado y película exterior</span><strong>{warranties.exterior}</strong></li>
          </ul>
          <p><Link href="/garantias/">Ver todas las garantías</Link></p>
        </div>
      </section>

      {/* 9. FAQ. Textos de Fer (19, 20 y 23 nov 2026). */}
      <section className={styles.section} aria-labelledby="faq-titulo">
        <div className={`${styles.shell} ${styles.narrow}`}>
          <p className={styles.kicker}>Preguntas frecuentes</p>
          <h2 id="faq-titulo">Lo que más nos preguntan.</h2>
          <div className={styles.faq}>
            <details>
              <summary>¿Se ve hacia adentro de noche?</summary>
              <p>De día, desde afuera cuesta ver hacia adentro.</p>
              <p>De noche, si prendes la luz de adentro, sí se puede ver hacia adentro.</p>
            </details>
            <details>
              <summary>¿Cuántas personas van a mi casa?</summary>
              <p>Mandamos el menor número de instaladores que pida el trabajo, normalmente de 2 a 4 según el tamaño.</p>
              <p>Cada uno se queda en los cristales que le tocan.</p>
            </details>
            <details>
              <summary>¿Tengo que limpiar mis ventanas antes?</summary>
              <p>No. Nosotros limpiamos y preparamos cada cristal. El polvo normal no es problema.</p>
              <p>Avísanos si algún cristal tiene un daño o sarro muy marcado, porque cambia la preparación.</p>
            </details>
            <details>
              <summary>¿Cobran andamio en casa o negocio?</summary>
              <p>El andamio solo se cobra en lugares de doble o triple altura.</p>
              <p>Eso quiere decir ventanas muy altas, como de dos o tres pisos.</p>
            </details>
            <details>
              <summary>¿Su fuerte es casa o auto?</summary>
              <p>Los dos. Tenemos un equipo para casa y negocio, y otro distinto para autos.</p>
            </details>
            <details>
              <summary>¿Qué película instalan?</summary>
              <p>Película nanocerámica HIGHTECH, línea IR, y otras soluciones para ventanas de casa, negocio y auto.</p>
            </details>
            <details>
              <summary>¿Van a domicilio?</summary>
              <p>A casa y negocio, sí. El auto se trabaja en el taller, con cita.</p>
              <p>Solo vamos por un auto si son muchos juntos (una flotilla) o si es de una agencia.</p>
            </details>
          </div>
          <p style={{ marginTop: "1.5rem" }}><Link href="/preguntas-frecuentes/">Ver todas las preguntas</Link></p>
        </div>
      </section>

      {/* Enlaces a páginas locales. Fer, 23 nov 2026. */}
      <section className={styles.sectionAlt} aria-labelledby="ciudades-titulo">
        <div className={styles.shell}>
          <h2 id="ciudades-titulo">Atendemos en Zapopan y Guadalajara</h2>
          <ServiceAreaLinks />
        </div>
      </section>

      {/* 10. CIERRE */}
      <section className={`${styles.sectionDark} ${styles.closing}`} aria-labelledby="cierre-titulo">
        <div className={styles.shell}>
          <span className={styles.sunRule} aria-hidden="true" />
          <h2 id="cierre-titulo">Cuéntanos qué te molesta del sol.</h2>
          <p>Mándanos fotos de tus cristales o el modelo de tu auto.</p>
          <div className={styles.ctaRow}>
            <WhatsAppCTA label={ctaLabel} context={wa} position="FINAL_CTA" appearance="plain" className={styles.ctaLight} />
            <p className={styles.ctaNote} style={{ color: "#fff" }}>{responsePromise}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
