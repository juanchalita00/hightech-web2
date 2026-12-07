# Validación de certificados

Los certificados llevan un QR que abre `https://polarizadoshightech.com/certificados/<FOLIO>`.
La página dice si el certificado es válido, muestra sus datos y deja descargar el PDF oficial.

Folios vigentes (adendas 4 y 7, 6-dic-2026):

| Folio | Nombre | Tipo | PDF (sha256) |
|---|---|---|---|
| `HT-26-3XPDM` | José Manuel Navarro Saucedo | Curso | `public/certificados/HT-26-3XPDM-tf8i9ggz7j56.pdf` (`1811cc66…`) |
| `HT-26-XEXNS` | Alejandro Pantoja Munguia | Curso | `public/certificados/HT-26-XEXNS-mx664rhk4saf.pdf` (`52689ab0…`) |
| `HT-26-YSCHP` | Carlos Alberto Hernández Sánchez | Instalador Certificado Hightech | `public/certificados/HT-26-YSCHP-pn9iwrya9bwu.pdf` (`bb5e58ac…`) |

Historia de los PDF: copias de los «-digital» de `certificados-curso-2026-12/v3/` (adenda 4) → con rúbrica (`fab3390`) → título en trazos (`763c503`) → con el cargo «Director General» debajo del nombre de Fer y el de instalador de Carlos (adenda 7, desde `certificados-publicar-2026-12-06/`). Siempre con el mismo nombre de archivo, así que las URL no cambiaron. Los folios de prueba `HT-CUR-2026-001` y `-002` se quitaron y ya dan 404.

**Dos tipos de certificado.** Si el folio trae `curso`, es de curso y exige `curso`, `inicio`, `fin`, `horas` y `representacion`. Si trae **`tipo`** (por ejemplo «Instalador Certificado Hightech») y no `curso`, la página muestra «Tipo» y **omite Fechas, Duración y En representación de**; `validate:content` no exige esos campos. Folio, Lugar, Expedido y Estado van en los dos.

## Qué hay

| Pieza | Archivo |
|---|---|
| Datos (la única fuente) | `content/certificados.json` |
| Búsqueda, normalización (`normalizeFolio`, `parseFolioInput`), fechas y metadatos | `src/lib/certificados.ts` |
| Buscador `/certificados/` (200, noindex) | `src/app/certificados/page.tsx` |
| El formulario (índice y 404) | `src/app/certificados/FolioSearch.tsx` (+ `FolioBuscado.tsx`, que lo precarga en el 404) |
| Folio válido | `src/app/certificados/[folio]/page.tsx` |
| Folio que no existe (404 con buscador) | `src/app/certificados/not-found.tsx` |
| Redirección del buscador (307) y límite de consultas (429) | `src/middleware.ts` |
| Estilo | `src/app/certificados/certificados.module.css` (tokens de `globals.css`) |
| `X-Robots-Tag: noindex, nofollow` | `next.config.ts` → `headers()` |
| PDF de cada folio | `public/certificados/<FOLIO>-<código>.pdf`, referenciado en el campo `pdf` |
| Candados | `scripts/validate-content.mjs` y `scripts/validate-seo.mjs` (este revisa también que el middleware cubra `/certificados`) |

Reglas:

- **Marca:** en toda la página de certificados se escribe «Hightech Polarizados», pegado (corrección de Fer, 6-dic-2026). Sale del campo `emisor` de `content/certificados.json`. `validate:content` falla si la marca aparece separada en dos palabras en los archivos de certificados.
- **Sello:** «Certificado válido» y, debajo, «Emitido por Hightech Polarizados». Es el único lugar donde va esa frase.
- **Pie de la tarjeta** (adenda 6): una línea discreta, no una franja. Logo de 88–92 px y, en gris chico, «Folio <FOLIO> · Verificado en polarizadoshightech.com» (el dominio sale de `publication-truth.json`). En el celular son dos líneas junto al logo; bajo 375 px, el logo arriba y el texto abajo.
- **Folio:** `HT-AA-XXXXX`, con 5 caracteres al azar del alfabeto `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (sin 0, 1, I, L, O). No son consecutivos. `validate:content` rechaza cualquier otro formato.
- `/certificados/` es el **buscador** (200, `noindex`): título, una línea de ayuda, la casilla «Escribe el folio de tu certificado» y el botón «Consultar». **No lista folios** ni nombres. Sin captcha.
- Solo se publica el **nombre**, completo y en un solo campo (`nombre`). Ningún otro dato personal (ni correo, ni teléfono, ni CURP). `validate:content` falla si aparece otro campo.
- **Normalización** (una sola función, `normalizeFolio` en `src/lib/certificados.ts`, que usan el buscador, el middleware y `[folio]`): quita espacios por fuera y por dentro, pasa a mayúsculas, cuenta los guiones largos como guion normal y acepta guiones de más o de menos. `ht 26 xexns`, `HT26XEXNS`, `ht--26--xexns` y `ht-26-xexns` llevan todos a `HT-26-XEXNS`.
- Fuera de Google: `noindex, nofollow` en la página y en el header. No va en `sitemap.ts`, ni en `content/routes.json`, ni en el menú, ni en enlaces internos. **No** se bloquea en `robots.txt`: Google tiene que poder entrar para ver el `noindex`. `validate:seo` revisa todo esto.
- Folio que no existe: 404, tono amable, el buscador precargado, y WhatsApp y teléfono tomados de `content/publication-truth.json`.
- En estas páginas se oculta el botón flotante de WhatsApp (regla `:has()` en `certificados.module.css`, solo aplica aquí): en el celular tapaba los datos, y el 404 ya trae su propio botón. El aviso de cookies sí se muestra.
- Ojo: en Next 16, el 404 de una ruta dinámica (`notFound()`) llega con el HTML vacío y se pinta con JavaScript (pasa igual en `/blog/<slug>` del sitio). El código 404 y el `noindex` sí van en la respuesta; sin JavaScript no se ve el texto (ni el buscador de esa pantalla). El buscador de `/certificados/` sí funciona sin JavaScript.
- El QR de los PDF apunta a la URL **sin** diagonal final. El sitio tiene `trailingSlash: true`, así que responde 308 a `…/<FOLIO>/` y luego 200. Funciona; es un salto extra.

## Buscador

- Es un **form GET** normal a `/certificados/?folio=...`: funciona igual con y sin JavaScript (probado con Chrome en los dos modos).
- `src/middleware.ts` lee `folio` con `parseFolioInput`:
  - si sirve → **307** a `/certificados/<FOLIO>/` (ya con la diagonal final, para no sumar un 308);
  - si viene **vacío** → la página se queda en `/certificados/` y dice «Escribe el folio. Lo encuentras en tu certificado, junto al código QR.»;
  - si es **basura** (símbolos, más de 40 caracteres) → se queda y dice «Eso no parece un folio. Escríbelo como viene en tu certificado: empieza con HT.»;
  - un folio con buena forma que no existe → 307 → **404** con el mismo buscador, precargado con lo que se buscó.
- El `action` del form es `/certificados/` (con diagonal). `/certificados?folio=...` sin diagonal también funciona: 308 → 307.
- Casilla: `label` real, `autocomplete="off"`, `autocapitalize="characters"`, `inputmode="text"`, letra de 18 px (con menos de 16 px el iPhone hace zoom), foco visible de 3 px. El error va con `aria-invalid`, `aria-describedby` y `role="alert"`.
- **Privacidad:** `FolioSearch.tsx` y `FolioBuscado.tsx` **no** importan `src/lib/certificados.ts`. Si lo hicieran, `content/certificados.json` (nombres y folios) acabaría en el JavaScript del navegador. Comprobación: `grep -rl -e Navarro -e Pantoja .next/static` no debe encontrar nada.

## Límite de consultas (429)

- En `src/middleware.ts`, **solo** para `/certificados` y `/certificados/*` (página, buscador y PDF). El resto del sitio no cuenta ni se bloquea.
- **30 solicitudes por minuto por IP**, en ventana fija (empieza con la primera solicitud de esa IP y dura 60 s).
- La IP sale de `x-real-ip` o, si no está, del primer valor de `x-forwarded-for`. En Vercel esos headers los pone la plataforma. Fuera de Vercel (por ejemplo, `npm run start` sin proxy) los puede mandar cualquiera; así es como se prueba.
- Al pasarse: **429** con `Retry-After` (segundos que faltan), `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow` y una página corta con la marca y el teléfono: «Hiciste muchas consultas seguidas. Espera un minuto y vuelve a intentar.».
- **El contador vive en memoria y es por instancia.** Cada instancia del servidor (en Vercel, cada función o región que esté despierta) lleva su propia cuenta y la pierde al reiniciarse. Sirve para frenar a quien pruebe folios a mano o con un script sencillo; no frena un ataque repartido entre muchas IPs o instancias. Para que el Map no crezca sin fin, cada minuto se borran las ventanas vencidas, y si hay más de 10,000 IPs se borran las más viejas.
- **Mejora recomendada:** una regla de **rate limit en Vercel Firewall (WAF)** para `/certificados`, configurada en el panel de Vercel del proyecto (Firewall → reglas personalizadas → Rate limit). Esa cuenta es global y se aplica antes de llegar al sitio. **Rod no tiene acceso al equipo `hightech4` en Vercel**: la tiene que configurar quien administre ese equipo. Cuando exista, el límite del middleware puede quedarse como segunda capa.
- Para cambiar los números: `CERT_LIMIT` y `CERT_WINDOW_MS` en `src/middleware.ts`.
- El middleware sigue respondiendo **410** en `/author`, `/wp-admin`, `/wp-login.php` y `/wp-sitemap-users-1.xml`, como antes; solo se agregaron `/certificados` y `/certificados/:path*` a su `matcher`.

## Corregir un nombre (por ejemplo, Munguia → Munguía)

1. En `content/certificados.json`, cambia **solo** el campo `nombre` de ese folio. El nombre está en un solo lugar.
2. Vuelve a generar el PDF en `certificados-curso-2026-12/v3/` (edita `apellido_materno` en su `datos.json` y corre `python3 generar-html.py && node render.mjs`).
3. Cambia el PDF siguiendo «Cambiar el PDF de un folio» (abajo).
4. `npm run build` y prueba la página.

## Cómo agregar un folio

1. Saca un folio nuevo, al azar y sin repetir:

```bash
node -e "const c=require('crypto');const a='23456789ABCDEFGHJKMNPQRSTUVWXYZ';let s='';for(let i=0;i<5;i++)s+=a[c.randomInt(a.length)];console.log('HT-26-'+s)"
```

2. Abre `content/certificados.json` y copia un bloque completo dentro de `"certificados"`:

```json
{
  "folio": "HT-26-XXXXX",
  "nombre": "Nombre Completo",
  "curso": "Curso Intensivo de Introducción al Polarizado Automotriz",
  "inicio": "2026-12-04",
  "fin": "2026-12-06",
  "horas": 21,
  "lugar": "Zapopan, Jalisco",
  "representacion": "Elite Car Detailing",
  "expedido": "2026-12-06",
  "estado": "VALIDO",
  "pdf": "/certificados/HT-26-XXXXX-<código>.pdf"
}
```

   - `representacion` se muestra como «En representación de: …».
   - `pdf` es opcional: si no está, la página no muestra el botón de descarga. Cómo poner el PDF: abajo, en «PDF del certificado».

3. Fechas en formato `AAAA-MM-DD`. La página las escribe en español («Del 4 al 6 de diciembre de 2026»).
4. `estado`: `VALIDO` o `REVOCADO`. Un folio `REVOCADO` deja de encontrarse (sale la pantalla de «no encontramos»).
5. Corre `npm run build`. `validate:content` revisa: folio con formato correcto y sin repetir, campos completos, fechas bien escritas, PDF bien nombrado y existente, y que no haya datos personales extra. Si pruebas con curl sin la diagonal final, usa `-L`.
6. Publica como el resto del sitio (lo hace Rod). El folio nuevo queda en `/certificados/HT-26-XXXXX/`.
7. Prueba el QR con el celular antes de imprimir.

## PDF del certificado

El folio válido muestra el botón «Descargar certificado (PDF)». El folio que no existe no lo muestra.

- El archivo vive en `public/certificados/` y se llama **folio + código aleatorio de 10 o más caracteres** (minúsculas y números), por ejemplo `HT-26-3XPDM-tf8i9ggz7j56.pdf`. Así no se puede adivinar la dirección de otro PDF.
- Al descargarlo, el navegador lo guarda como `Certificado-<FOLIO>.pdf` (atributo `download`), sin el código.
- Lleva `X-Robots-Tag: noindex, nofollow` por la regla `/certificados/:path*` de `next.config.ts`. No está en el sitemap. Next no lista carpetas: `/certificados/` da el 404 de la página.
- `validate:content` falla si el nombre no sigue la regla, si el archivo no existe, o si hay un PDF en `public/certificados/` que ningún folio usa.
- Usa el PDF **«-digital»** de `certificados-curso-2026-12/v3/`, no los de imprenta ni impresión. Cópialo, no lo muevas ni lo edites.

Código aleatorio nuevo (12 caracteres, sin letras que se confunden):

```bash
node -e "const c=require('crypto');const a='abcdefghijkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<12;i++)s+=a[c.randomInt(a.length)];console.log(s)"
```

### Cambiar el PDF de un folio

1. Saca un código nuevo con el comando de arriba. Un código nuevo hace que nadie se quede con el PDF viejo guardado en caché.
2. Copia el PDF a `public/certificados/<FOLIO>-<código-nuevo>.pdf`.
3. En `content/certificados.json`, cambia `pdf` de ese folio al nombre nuevo.
4. Borra el PDF viejo de `public/certificados/` (si lo dejas, `validate:content` falla).
5. `npm run build`. Abre `/certificados/<FOLIO>/`, toca «Descargar certificado (PDF)» y revisa que salga el correcto.
6. Commit y publicación (Rod).

También se puede sobrescribir el archivo con el mismo nombre, pero entonces algún navegador o la caché de Vercel podrían seguir mostrando el viejo un rato.

## Pendiente

- Confirmar «Munguia» o «Munguía» (ver «Corregir un nombre»).
- Un estado «revocado» con su propia pantalla («Este certificado ya no es válido»), si algún día hace falta. Hoy un folio revocado se comporta como uno que no existe.
- La miga de pan en JSON-LD (`RouteSchema`) incluye `/certificados/` y el folio. Es inofensivo porque la página es `noindex`; no se tocó para no mover nada más del sitio.
