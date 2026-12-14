import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const truth = readJson("content/publication-truth.json");
const routes = readJson("content/routes.json");
const release = readJson("content/release-state.json");
const legal = readJson("content/legal-documents.json");
const warranties = readJson("content/warranties.json");
const projects = readJson("content/projects.json");
const reviews = readJson("content/reviews.json");

const errors = [];
const thirdParty = readJson("content/third-party-registry.json");
if (!release.production.analyticsPrivacyApproved && thirdParty.providers.some((provider) => provider.enabled === true)) {
  errors.push("Hay terceros de analytics/ads habilitados sin aprobación de privacidad.");
}
if (truth.site?.canonicalBaseUrl !== "https://polarizadoshightech.com") {
  errors.push("Canonical base URL no coincide con la política aprobada.");
}
if (truth.site?.canonicalHost !== "polarizadoshightech.com") {
  errors.push("canonicalHost debe ser polarizadoshightech.com.");
}
if (truth.contact?.emailSales !== "ventas@polarizadoshightech.com") {
  errors.push("El correo público debe ser ventas@polarizadoshightech.com.");
}
const googleReviews = readJson("content/google-reviews.json");
if (!Array.isArray(googleReviews.items)) errors.push("google-reviews.json: items debe ser un arreglo.");
if (googleReviews.aggregateRating) errors.push("google-reviews.json no debe traer un promedio.");
for (const review of googleReviews.items ?? []) {
  for (const field of ["author", "quote", "sourceUrl"]) {
    if (!review[field] || typeof review[field] !== "string") errors.push(`google-reviews: falta ${field}.`);
  }
  if (review.publishedAt != null && (typeof review.publishedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(review.publishedAt))) {
    errors.push("google-reviews: publishedAt debe ser YYYY-MM-DD.");
  }
  if (review.sourceUrl && !/^https:\/\/(www\.google\.com\/maps|maps\.google\.com\/)/.test(review.sourceUrl)) {
    errors.push("google-reviews: sourceUrl debe ser una URL de Google Maps.");
  }
  if (review.rating != null && (typeof review.rating !== "number" || review.rating < 1 || review.rating > 5)) {
    errors.push("google-reviews: rating solo puede ser un número de 1 a 5 de esa reseña.");
  }
}

if (release.sourceOfTruthVersion !== "0.19") errors.push("release-state no apunta a System of Truth v0.19.");
if (truth.meta?.source !== "HIGHTECH_Web2_System_of_Truth_v0.19") errors.push("publication-truth no apunta a System of Truth v0.19.");
const expected = {
  IR75: [75, 99, 95, 950, 59, 0.48],
  IR50: [48, 99, 95, 950, 72, 0.32],
  IR35: [35, 99, 95, 950, 79, 0.25],
  IR15: [15, 99, 95, 950, 87, 0.15],
  IR5: [3, 99, 95, 950, 96, 0.09],
};

for (const product of truth.nano) {
  const canonical = expected[product.id];
  if (!canonical) errors.push(`Producto nano inesperado: ${product.id}`);
  else {
    const actual = [product.vlt, product.uv, product.infraredRejection, product.infraredWavelengthNm, product.tser, product.shadingCoefficient];
    if (JSON.stringify(actual) !== JSON.stringify(canonical)) errors.push(`Specs alteradas para ${product.id}: ${actual.join("/")}`);
  }
}

// Certificados: folio único y bien formado; solo el nombre como dato personal.
const certificados = readJson("content/certificados.json");
// Dos tipos (adenda 7): certificado de CURSO (exige todo) y certificado con `tipo` (p. ej. «Instalador Certificado
// Hightech»), que no exige los campos del curso. Los campos comunes se exigen siempre.
const certCommonKeys = ["folio", "nombre", "lugar", "expedido", "estado"];
const certCourseKeys = ["curso", "inicio", "fin", "horas", "representacion"];
const certKeys = [...certCommonKeys, ...certCourseKeys, "tipo"];
// Folio no secuencial: HT-AA-XXXXX con el alfabeto sin caracteres ambiguos (sin 0, 1, I, L, O).
const certFolioFormat = /^HT-\d{2}-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{5}$/;
const certFolios = new Set();
const certPdfs = new Set();
// Marca de la página de certificados (Fer, 6-dic-2026): «Hightech Polarizados», pegada.
if (certificados.emisor !== "Hightech Polarizados") errors.push('certificados.json: emisor debe ser "Hightech Polarizados".');
for (const rel of ["content/certificados.json", "src/lib/certificados.ts", "docs/CERTIFICADOS.md"]) {
  if (/High Tech/.test(fs.readFileSync(path.join(root, rel), "utf8"))) errors.push(`${rel}: la marca se escribe «Hightech», no «High Tech».`);
}
for (const file of fs.readdirSync(path.join(root, "src/app/certificados"), { recursive: true })) {
  const full = path.join(root, "src/app/certificados", String(file));
  if (fs.statSync(full).isFile() && /High Tech/.test(fs.readFileSync(full, "utf8"))) errors.push(`src/app/certificados/${file}: la marca se escribe «Hightech», no «High Tech».`);
}
for (const cert of certificados.certificados ?? []) {
  const label = cert.folio ?? "(sin folio)";
  // pdf es opcional; si está, el nombre no se puede adivinar: folio + código aleatorio de 10 o más caracteres.
  if (cert.pdf != null) {
    const expected = new RegExp(`^/certificados/${String(cert.folio).replace(/[-]/g, "\\-")}-[a-z0-9]{10,}\\.pdf$`);
    if (typeof cert.pdf !== "string" || !expected.test(cert.pdf)) errors.push(`certificados ${label}: pdf debe ser /certificados/${label}-<código de 10+ caracteres>.pdf`);
    else if (!fs.existsSync(path.join(root, "public", cert.pdf))) errors.push(`certificados ${label}: no existe public${cert.pdf}`);
    certPdfs.add(String(cert.pdf).replace(/^\/certificados\//, ""));
  }
  const extra = Object.keys(cert).filter((key) => !certKeys.includes(key) && key !== "pdf");
  if (extra.length) errors.push(`certificados ${label}: campos no permitidos (${extra.join(", ")}). Solo el nombre como dato personal.`);
  const hasTipo = cert.tipo != null;
  if (hasTipo && (typeof cert.tipo !== "string" || cert.tipo.trim() === "")) errors.push(`certificados ${label}: tipo debe ser un texto.`);
  const required = hasTipo ? certCommonKeys : [...certCommonKeys, ...certCourseKeys];
  for (const key of required) if (cert[key] == null || cert[key] === "") errors.push(`certificados ${label}: falta ${key}.`);
  if (typeof cert.folio !== "string" || !certFolioFormat.test(cert.folio)) errors.push(`certificados ${label}: folio debe ser HT-AA-XXXXX (5 caracteres de 23456789ABCDEFGHJKMNPQRSTUVWXYZ).`);
  const key = String(cert.folio).toUpperCase();
  if (certFolios.has(key)) errors.push(`certificados ${label}: folio repetido.`);
  certFolios.add(key);
  for (const field of ["inicio", "fin", "expedido"]) {
    if (field !== "expedido" && hasTipo && cert[field] == null) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(cert[field] ?? "")) errors.push(`certificados ${label}: ${field} debe ser AAAA-MM-DD.`);
  }
  if (!["VALIDO", "REVOCADO"].includes(cert.estado)) errors.push(`certificados ${label}: estado debe ser VALIDO o REVOCADO.`);
  if (!(hasTipo && cert.horas == null) && (!Number.isFinite(cert.horas) || cert.horas <= 0)) errors.push(`certificados ${label}: horas debe ser un número positivo.`);
}

const certDir = path.join(root, "public/certificados");
if (fs.existsSync(certDir)) {
  for (const file of fs.readdirSync(certDir)) {
    if (!certPdfs.has(file)) errors.push(`public/certificados/${file}: no lo usa ningún folio de content/certificados.json (bórralo o agrégalo).`);
  }
}

const paths = routes.map((r) => r.path);
if (new Set(paths).size !== paths.length) errors.push("Hay rutas duplicadas en content/routes.json");

if (!release.production.napApproved && truth.contact.exactAddress) {
  errors.push("NAP no está aprobado pero publication-truth expone una dirección exacta.");
}

if (!release.production.warrantiesApproved && warranties.length > 0) {
  errors.push("Hay garantías públicas cargadas aunque warrantiesApproved=false.");
}

for (const doc of legal) {
  if (doc.status.endsWith("BLOCKED") && doc.version) errors.push(`${doc.documentId}: documento bloqueado no debe tener versión pública activa.`);
}

if (truth.jaliscoAutomotive.operationalReference.status !== "ACTIVE_OPERATIONAL_REFERENCE") {
  errors.push("La referencia operativa 75/35/20 perdió su estado activo.");
}
if (truth.jaliscoAutomotive.windshieldLegalConclusion !== "UNRESOLVED") {
  errors.push("La conclusión jurídica específica de parabrisas debe seguir UNRESOLVED.");
}

if (truth.technicalPolicy?.infrared?.currentEvidenceScope !== "POINT_MEASUREMENT_ONLY") {
  errors.push("El alcance IR debe seguir limitado a medición puntual.");
}
if (truth.technicalPolicy?.infrared?.supportedWavelengthNm !== 950) {
  errors.push("La única longitud de onda IR cuantitativa soportada actualmente debe ser 950 nm.");
}
if (truth.technicalPolicy?.infrared?.spectralCurveAvailable !== false || truth.technicalPolicy?.infrared?.multiWavelengthClaimsAllowed !== false) {
  errors.push("No existe curva espectral ni permiso para claims IR multi-longitud de onda.");
}


if (truth.servicePolicy?.automotive?.installationMode !== "WORKSHOP_OR_REVIEWED_ON_SITE") {
  errors.push("La instalación automotriz debe conservar WORKSHOP_OR_REVIEWED_ON_SITE.");
}

const publicProjectRecords = projects.items.filter((project) => project.publicationAllowed === true && project.status === "PUBLISHED");
if (!release.routes.projectsPublic && publicProjectRecords.length) {
  errors.push("Hay proyectos marcados PUBLISHED aunque projectsPublic=false.");
}
if (release.routes.projectsPublic && !publicProjectRecords.length) {
  errors.push("projectsPublic=true sin proyectos publicables.");
}
for (const project of publicProjectRecords) {
  for (const field of ["productId", "problem", "observedResult", "permission"]) {
    if (!project[field] || project[field] === "UNKNOWN") errors.push(`${project.projectId}: falta ${field} para publicación.`);
  }
}

const publicReviews = reviews.items.filter((review) => review.publicationAllowed === true);
if (!release.routes.reviewsPublic && publicReviews.length) {
  errors.push("Hay reviews publicables aunque reviewsPublic=false.");
}
if (release.routes.reviewsPublic && !publicReviews.length) {
  errors.push("reviewsPublic=true sin reviews verificadas.");
}
for (const review of publicReviews) {
  if (!review.source || !review.sourceUrl || !review.publishedAt || !review.quote) errors.push(`${review.reviewId}: review incompleta.`);
}

// Corrección 2 (13-dic-2026, pedido de Marcos): el coeficiente de sombreado queda como dato
// (linea-ir-specs.ts y publication-truth.json) pero oculto hasta que Fer lo confirme; y el TSER
// no se presenta como «Bloquea hasta X % del calor» ni sale en /automotriz/.
{
  const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(rel) : /\.(tsx?|mdx?)$/.test(entry.name) ? [rel] : [];
  });
  for (const rel of [...walk("src/app"), ...walk("src/components")]) {
    const code = fs.readFileSync(path.join(root, rel), "utf8");
    if (/coeficiente de sombreado|shadingCoefficient|key:\s*"shading"/i.test(code.replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, ""))) {
      errors.push(`${rel}: el coeficiente de sombreado está oculto hasta que Fer lo confirme.`);
    }
    if (/Bloquea hasta \$?\{?[^}]*tser|% del calor/.test(code)) errors.push(`${rel}: el TSER no se presenta como «Bloquea hasta X % del calor».`);
  }
  if (/tser/i.test(fs.readFileSync(path.join(root, "src/components/AutomotiveToneGuide.tsx"), "utf8"))) {
    errors.push("AutomotiveToneGuide.tsx: /automotriz/ no muestra el TSER como cifra (pedido de Marcos).");
  }
}

if (errors.length) {
  console.error("\nCONTENT GATE FAILED\n");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Content gate OK: ${truth.nano.length} productos nano, ${routes.length} rutas registradas.`);
