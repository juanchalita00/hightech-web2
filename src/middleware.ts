import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import publicationTruth from "../content/publication-truth.json";
import { parseFolioInput } from "@/lib/certificados";

const gone = [
  /^\/author(?:\/.*)?$/,
  /^\/wp-admin(?:\/.*)?$/,
  /^\/wp-login\.php$/,
  /^\/wp-sitemap-users-1\.xml$/,
];

// ---------------------------------------------------------------------------
// Límite de consultas para /certificados y /certificados/* (incluidos los PDF).
// 30 solicitudes por minuto por IP, ventana fija. Contador en memoria, POR INSTANCIA:
// cada instancia del servidor (o región) lleva su propia cuenta. La mejora es una regla de
// rate limit en Vercel Firewall (WAF). Ver docs/CERTIFICADOS.md.
// ---------------------------------------------------------------------------
const CERT_LIMIT = 30;
const CERT_WINDOW_MS = 60_000;
const CERT_MAX_KEYS = 10_000;

type Bucket = { start: number; count: number };
const buckets = new Map<string, Bucket>();
let lastSweep = 0;

function isCertificadosPath(path: string) {
  return path === "/certificados" || path.startsWith("/certificados/");
}

/** IP del visitante: x-real-ip o el primer valor de x-forwarded-for (en Vercel los pone la plataforma). */
function clientIp(request: NextRequest): string {
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const first = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return first || "desconocida";
}

/** Limpieza: borra ventanas vencidas; si aún hay demasiadas IPs, borra las más viejas. */
function sweep(now: number) {
  if (now - lastSweep < CERT_WINDOW_MS && buckets.size < CERT_MAX_KEYS) return;
  lastSweep = now;
  for (const [ip, bucket] of buckets) {
    if (now - bucket.start >= CERT_WINDOW_MS) buckets.delete(ip);
  }
  while (buckets.size >= CERT_MAX_KEYS) {
    const oldest = buckets.keys().next().value;
    if (oldest === undefined) break;
    buckets.delete(oldest);
  }
}

function hit(ip: string, now: number): Bucket {
  sweep(now);
  let bucket = buckets.get(ip);
  if (!bucket || now - bucket.start >= CERT_WINDOW_MS) {
    buckets.delete(ip);
    bucket = { start: now, count: 0 };
    buckets.set(ip, bucket);
  }
  bucket.count += 1;
  return bucket;
}

function tooManyRequests(retryAfter: number) {
  const { phoneDisplay, phoneE164 } = publicationTruth.contact;
  const html = `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Espera un minuto | Hightech Polarizados</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f7fb;color:#101528;font-family:"Source Sans 3",system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.55}
  main{width:min(calc(100% - 2rem),32rem);background:#fff;border:1px solid #dfe4ee;border-radius:1.625rem;box-shadow:0 22px 70px rgba(25,37,82,.10);overflow:hidden}
  .top{background:#0d1533;color:#fff;padding:1.2rem 1.6rem;font-weight:800;letter-spacing:.02em;border-bottom:4px solid #feb139}
  .body{padding:1.6rem}
  h1{margin:0 0 .6rem;font-size:1.6rem;line-height:1.15;color:#1b244a}
  p{margin:0 0 1rem;font-size:1.08rem}
  a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.8rem 1.2rem;border-radius:999px;background:#293462;color:#fff;font-weight:760;text-decoration:none}
  a:focus-visible{outline:3px solid #3f57a6;outline-offset:4px}
</style>
</head>
<body>
<main>
  <div class="top">Hightech Polarizados</div>
  <div class="body">
    <h1>Espera un minuto</h1>
    <p>Hiciste muchas consultas seguidas. Espera un minuto y vuelve a intentar.</p>
    <p>¿Tienes prisa? Llámanos al ${phoneDisplay}.</p>
    <a href="tel:${phoneE164}">Llamar al ${phoneDisplay}</a>
  </div>
</main>
</body>
</html>`;
  return new NextResponse(html, {
    status: 429,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Retry-After": String(retryAfter),
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (gone.some((pattern) => pattern.test(path))) {
    return new NextResponse("Gone", { status: 410 });
  }
  if (isCertificadosPath(path)) {
    const now = Date.now();
    const bucket = hit(clientIp(request), now);
    if (bucket.count > CERT_LIMIT) {
      const retryAfter = Math.max(1, Math.ceil((bucket.start + CERT_WINDOW_MS - now) / 1000));
      return tooManyRequests(retryAfter);
    }
    // Buscador (form GET, funciona sin JavaScript): /certificados/?folio=... → 307 a /certificados/<FOLIO>/.
    // Vacío o basura: sigue a la página, que muestra el mensaje amable.
    if ((path === "/certificados" || path === "/certificados/") && request.nextUrl.searchParams.has("folio")) {
      const input = parseFolioInput(request.nextUrl.searchParams.get("folio"));
      if (input.ok) {
        const target = new URL(`/certificados/${encodeURIComponent(input.folio)}/`, request.url);
        return NextResponse.redirect(target, 307);
      }
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/author/:path*",
    "/author",
    "/wp-admin/:path*",
    "/wp-login.php",
    "/wp-sitemap-users-1.xml",
    "/certificados",
    "/certificados/:path*",
  ],
};
