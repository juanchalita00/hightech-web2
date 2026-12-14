import type { Metadata } from "next";
import { pageRobots } from "@/lib/deployment-env";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductCTA } from "@/components/ProductCTA";
import { requireReleasedInProduction } from "@/lib/deployment";
import { getPublicProject, getPublicProjects } from "@/lib/projects";
import { release } from "@/lib/truth";
import { ogFor } from "@/lib/seo";

const productLabel: Record<string, string> = { NANOCERAMICA: "Nanocerámica" };

/** Descripción propia de cada proyecto (brief 13 dic 2026: las 3 eran iguales). Solo con lo que dice content/projects.json. */
const projectDescriptions: Record<string, string> = {
  "aeropuerto-internacional-de-guadalajara":
    "Película nanocerámica en un pasillo de cristal junto a la plataforma del Aeropuerto Internacional de Guadalajara, con sol directo y operación continua.",
  "ventanal-residencial":
    "Caso de un ventanal de piso a techo en una casa: película nanocerámica para bajar el calor junto a la ventana sin perder la vista de la sala.",
  "oficina-con-cristal":
    "Caso de una oficina con divisiones y ventanales de cristal: película nanocerámica para bajar el calor y ordenar la luz del área de trabajo.",
};

export function generateStaticParams() {
  return getPublicProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublicProject(slug);
  if (!project) return { robots: { index: false, follow: false } };
  return {
    title: slug === "aeropuerto-internacional-de-guadalajara" ? "Caso: Aeropuerto de Guadalajara" : `Polarizado: ${project.internalTitle}`,
    description: projectDescriptions[slug] ?? project.problem,
    alternates:{canonical:`/proyectos/${slug}/`}, openGraph: ogFor(`/proyectos/${slug}/`),
    robots: pageRobots(release.routes.projectsPublic),
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  requireReleasedInProduction(release.routes.projectsPublic);
  const project = getPublicProject(slug);
  if (!project) notFound();
  const image = project.image;
  const imageAlt = project.imageAlt;
  return (
    <>
      <section className="section">
        <div className="container" style={{ display: "grid", gap: "1.25rem" }}>
          <p className="eyebrow">Proyecto</p>
          <h1>{project.internalTitle}</h1>
          {image ? (
            <Image src={image} alt={imageAlt || project.internalTitle} width={1600} height={1000} style={{ width: "100%", height: "auto", borderRadius: "1rem" }} />
          ) : null}
          <div className="project-case-grid">
            <div>
              <p className="eyebrow">Qué se buscaba</p>
              <h2>{project.problem}</h2>
              <p>{project.observedResult}</p>
            </div>
            <div className="project-case-facts">
              <div><span>Película</span><strong>{productLabel[project.productId ?? ""] ?? project.productId}</strong></div>
              <div><span>Lugar</span><strong>{project.locationGeneral}</strong></div>
            </div>
          </div>
        </div>
      </section>
      <ProductCTA
        title="¿Tienes un cristal parecido?"
        text="El caso muestra cómo se instaló. Otro vidrio se cotiza con sus propias medidas."
        cta="WhatsApp"
        context={{ sourcePage: `/proyectos/${slug}/`, businessLine: project.businessLine }}
        secondaryHref="/proyectos/"
        secondaryLabel="Ver proyectos"
      />
    </>
  );
}
