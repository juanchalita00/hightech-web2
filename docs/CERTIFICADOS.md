# Validación de certificados

Los certificados llevan un QR que abre `https://polarizadoshightech.com/certificados/<FOLIO>`.
La página dice si el certificado es válido, muestra sus datos y deja descargar el PDF oficial.

Folios vigentes (adenda 4 de Groki, 6-dic-2026):

| Folio | Nombre | PDF |
|---|---|---|
| `HT-26-3XPDM` | José Manuel Navarro Saucedo | `public/certificados/HT-26-3XPDM-tf8i9ggz7j56.pdf` |
| `HT-26-XEXNS` | Alejandro Pantoja Munguia | `public/certificados/HT-26-XEXNS-mx664rhk4saf.pdf` |

Los PDF son copias exactas de los «-digital» de `certificados-curso-2026-12/v3/` (no los de imprenta ni impresión). Los folios de prueba `HT-CUR-2026-001` y `-002` se quitaron y ya dan 404.

## Qué hay

| Pieza | Archivo |
|---|---|
| Datos (la única fuente) | `content/certificados.json` |
| Búsqueda, fechas y metadatos | `src/lib/certificados.ts` |
| Folio válido | `src/app/certificados/[folio]/page.tsx` |
| Folio que no existe (404) | `src/app/certificados/not-found.tsx` |
| `/certificados/` sin folio (404) | `src/app/certificados/page.tsx` |
| Estilo | `src/app/certificados/certificados.module.css` (tokens de `globals.css`) |
| `X-Robots-Tag: noindex, nofollow` | `next.config.ts` → `headers()` |
| PDF de cada folio | `public/certificados/<FOLIO>-<código>.pdf`, referenciado en el campo `pdf` |
| Candados | `scripts/validate-content.mjs` y `scripts/validate-seo.mjs` |

Reglas:

- **Marca:** en toda la página de certificados se escribe «Hightech Polarizados», pegado (corrección de Fer, 6-dic-2026). Sale del campo `emisor` de `content/certificados.json`. `validate:content` falla si la marca aparece separada en dos palabras en los archivos de certificados.
- **Sello:** «Certificado válido» y, debajo, «Emitido por Hightech Polarizados».
- **Folio:** `HT-AA-XXXXX`, con 5 caracteres al azar del alfabeto `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (sin 0, 1, I, L, O). No son consecutivos. `validate:content` rechaza cualquier otro formato.
- No hay índice ni lista de folios. `/certificados/` responde 404.
- Solo se publica el **nombre**, completo y en un solo campo (`nombre`). Ningún otro dato personal (ni correo, ni teléfono, ni CURP). `validate:content` falla si aparece otro campo.
- El folio se encuentra sin importar mayúsculas, espacios ni guiones largos: `ht-26-3xpdm` encuentra `HT-26-3XPDM`.
- Fuera de Google: `noindex, nofollow` en la página y en el header. No va en `sitemap.ts`, ni en `content/routes.json`, ni en el menú, ni en enlaces internos. **No** se bloquea en `robots.txt`: Google tiene que poder entrar para ver el `noindex`. `validate:seo` revisa todo esto.
- Folio que no existe: 404, tono amable, WhatsApp y teléfono tomados de `content/publication-truth.json`.
- En estas páginas se oculta el botón flotante de WhatsApp (regla `:has()` en `certificados.module.css`, solo aplica aquí): en el celular tapaba los datos, y el 404 ya trae su propio botón. El aviso de cookies sí se muestra.
- Ojo: en Next 16, el 404 de una ruta dinámica (`notFound()`) llega con el HTML vacío y se pinta con JavaScript (pasa igual en `/blog/<slug>` del sitio). El código 404 y el `noindex` sí van en la respuesta; sin JavaScript no se ve el texto.
- El QR de los PDF apunta a la URL **sin** diagonal final. El sitio tiene `trailingSlash: true`, así que responde 308 a `…/<FOLIO>/` y luego 200. Funciona; es un salto extra.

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
