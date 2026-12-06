# Validación de certificados

Los certificados impresos llevan un QR que abre `https://polarizadoshightech.com/certificados/<FOLIO>/`.
La página dice si el certificado es válido y muestra sus datos.

## Qué hay

| Pieza | Archivo |
|---|---|
| Datos (la única fuente) | `content/certificados.json` |
| Búsqueda y fechas | `src/lib/certificados.ts` |
| Folio válido | `src/app/certificados/[folio]/page.tsx` |
| Folio que no existe (404) | `src/app/certificados/not-found.tsx` |
| `/certificados/` sin folio (404) | `src/app/certificados/page.tsx` |
| Estilo | `src/app/certificados/certificados.module.css` (tokens de `globals.css`) |
| `X-Robots-Tag: noindex, nofollow` | `next.config.ts` → `headers()` |
| PDF de cada folio | `public/certificados/<FOLIO>-<código>.pdf`, referenciado en el campo `pdf` |
| Candados | `scripts/validate-content.mjs` y `scripts/validate-seo.mjs` |

Reglas:

- **Marca:** en toda la página de certificados se escribe «Hightech Polarizados», pegado (corrección de Fer, 6-dic-2026). Sale del campo `emisor` de `content/certificados.json`. `validate:content` falla si la marca aparece separada en dos palabras en los archivos de certificados.
- No hay índice ni lista de folios. `/certificados/` responde 404.
- Solo se publica el **nombre**. Ningún otro dato personal (ni correo, ni teléfono, ni CURP). `validate:content` falla si aparece otro campo.
- El folio se encuentra sin importar mayúsculas, espacios ni guiones largos: `ht-cur-2026-001` encuentra `HT-CUR-2026-001`.
- Fuera de Google: `noindex, nofollow` en la página y en el header. No va en `sitemap.ts`, ni en `content/routes.json`, ni en el menú, ni en enlaces internos. **No** se bloquea en `robots.txt`: Google tiene que poder entrar para ver el `noindex`. `validate:seo` revisa todo esto.
- Folio que no existe: 404, tono amable, WhatsApp y teléfono tomados de `content/publication-truth.json`.
- En estas páginas se oculta el botón flotante de WhatsApp (regla `:has()` en `certificados.module.css`, solo aplica aquí): en el celular tapaba los datos, y el 404 ya trae su propio botón. El aviso de cookies sí se muestra.
- Ojo: en Next 16, el 404 de una ruta dinámica (`notFound()`) llega con el HTML vacío y se pinta con JavaScript (pasa igual en `/blog/<slug>` del sitio). El código 404 y el `noindex` sí van en la respuesta; sin JavaScript no se ve el texto.

## Cómo agregar un folio

1. Abre `content/certificados.json`.
2. Copia un bloque completo dentro de `"certificados"` y cambia los datos:

```json
{
  "folio": "HT-CUR-2026-003",
  "nombre": "Nombre Completo",
  "curso": "Curso Intensivo de Introducción al Polarizado Automotriz",
  "inicio": "2026-12-04",
  "fin": "2026-12-06",
  "horas": 21,
  "lugar": "Zapopan, Jalisco",
  "taller": "Elite Car Detailing",
  "expedido": "2026-12-06",
  "estado": "VALIDO",
  "pdf": "/certificados/HT-CUR-2026-003-<código>.pdf"
}
```

   `pdf` es opcional: si no está, la página no muestra el botón de descarga. Cómo poner el PDF: abajo, en «PDF del certificado».

3. Fechas en formato `AAAA-MM-DD`. La página las escribe en español («Del 4 al 6 de diciembre de 2026»).
4. `estado`: `VALIDO` o `REVOCADO`. Un folio `REVOCADO` deja de encontrarse (sale la pantalla de «no encontramos»).
5. Corre `npm run build` (usa `-L` si pruebas con curl sin la diagonal final: `/certificados/X` redirige 308 a `/certificados/X/`). `validate:content` revisa: folio con formato correcto y sin repetir, campos completos, fechas bien escritas y que no haya datos personales extra.
6. Publica como el resto del sitio (lo hace Rod). El folio nuevo queda en `/certificados/HT-CUR-2026-003/`.
7. Prueba el QR con el celular antes de imprimir.

## PDF del certificado

El folio válido muestra el botón «Descargar certificado (PDF)». El folio que no existe no lo muestra.

- El archivo vive en `public/certificados/` y se llama **folio + código aleatorio de 10 o más caracteres** (minúsculas y números), por ejemplo `HT-CUR-2026-001-ttkqzmetyza6.pdf`. Así no se puede adivinar la dirección de otro PDF.
- Al descargarlo, el navegador lo guarda como `Certificado-<FOLIO>.pdf` (atributo `download`), sin el código.
- Lleva `X-Robots-Tag: noindex, nofollow` por la regla `/certificados/:path*` de `next.config.ts`. No está en el sitemap. Next no lista carpetas: `/certificados/` da el 404 de la página.
- `validate:content` falla si el nombre no sigue la regla, si el archivo no existe, o si hay un PDF en `public/certificados/` que ningún folio usa.

Código aleatorio nuevo (12 caracteres, sin letras que se confunden):

```bash
node -e "const c=require('crypto');const a='abcdefghijkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<12;i++)s+=a[c.randomInt(a.length)];console.log(s)"
```

### Cambiar el PDF de prueba por el oficial

Hoy `HT-CUR-2026-001` y `HT-CUR-2026-002` tienen un **PDF DE PRUEBA** («PDF DE PRUEBA – se reemplaza por el oficial»). Cuando lleguen los PDFs finales:

1. Saca un código nuevo con el comando de arriba. Un código nuevo hace que nadie se quede con el de prueba guardado en caché.
2. Copia el PDF oficial a `public/certificados/HT-CUR-2026-001-<código-nuevo>.pdf`.
3. En `content/certificados.json`, cambia `pdf` de ese folio al nombre nuevo.
4. Borra el PDF de prueba viejo de `public/certificados/` (si lo dejas, `validate:content` falla).
5. `npm run build`. Abre `/certificados/HT-CUR-2026-001/`, toca «Descargar certificado (PDF)» y revisa que salga el oficial.
6. Repite con `HT-CUR-2026-002`. Commit y publicación (Rod).

También se puede sobrescribir el archivo con el mismo nombre, pero entonces algún navegador o la caché de Vercel podrían seguir mostrando el de prueba un rato.

Los PDFs de prueba se generaron con Chrome a partir de `content/certificados.json` (script `../encargos/pruebas-certificados/pdf-prueba.mjs`, fuera del repo).

## Propuesta: folios que no se puedan adivinar

Hoy los folios son consecutivos. Quien vea `HT-CUR-2026-001` puede probar `-002`, `-003`… y ver el nombre de otra persona. El dato es poco (solo nombre y curso), pero se puede cerrar.

**Propuesta:** a partir del siguiente certificado, agregar al folio un código corto aleatorio:

```
HT-CUR-2026-003-K7Q9
```

- 4 caracteres de un alfabeto sin letras que se confunden (sin `0/O`, `1/I/L`): `23456789ABCDEFGHJKMNPQRSTUVWXYZ` → 31⁴ ≈ 923 mil combinaciones por folio. Con 6 caracteres, ≈ 887 millones.
- Se genera una vez, con un generador aleatorio seguro (por ejemplo `crypto.randomInt` en Node), y se imprime en el certificado y en el QR.
- El código ya entra en el formato que acepta `validate:content` (`HT-XXX-AAAA-000-XXXX`). No hay que cambiar la página: el folio completo es la llave.
- Opcional: que el número corto (`HT-CUR-2026-003`) solo, sin código, dé la pantalla de «no encontramos».

**Para `HT-CUR-2026-001` y `HT-CUR-2026-002` se queda el folio tal cual**, porque ya va en el diseño impreso.

## Pendiente

- Un estado «revocado» con su propia pantalla («Este certificado ya no es válido»), si algún día hace falta. Hoy un folio revocado se comporta como uno que no existe.
- La miga de pan en JSON-LD (`RouteSchema`) incluye `/certificados/` y el folio. Es inofensivo porque la página es `noindex`; no se tocó para no mover nada más del sitio.
