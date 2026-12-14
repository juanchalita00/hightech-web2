# Noindex solo en vistas previas

Fecha: 13 dic 2026 (rama `union-web-2026-12`).

## Qué hace

Una vista previa de Vercel no debe aparecer en Google. Producción sí.

- **Vista previa** (`VERCEL_ENV=preview`), local y cualquier build **sin** `VERCEL_ENV`: todas las páginas salen con
  - el header `X-Robots-Tag: noindex, nofollow`, y
  - la etiqueta `<meta name="robots" content="noindex, nofollow">`.
- **Producción de Vercel** (`VERCEL_ENV=production`): no sale nada de eso. Solo quedan con noindex, como hoy, `/certificados/` (header + meta) y el aviso de privacidad (meta en su página; ya **no** está bloqueado en `robots.txt`).

La regla es una sola función: `isPreviewNoindex()` devuelve `true` cuando `process.env.VERCEL_ENV !== "production"`.

## Dónde está

| Archivo | Línea | Qué hace |
|---|---|---|
| `src/lib/deployment-env.ts` | 26 | `isPreviewNoindex()`: `VERCEL_ENV !== "production"` |
| `src/lib/deployment-env.ts` | 31 | `pageRobots()`: las páginas que piden `index: true` (tonos y proyectos) también salen noindex en vista previa |
| `next.config.ts` | 17 | Header `X-Robots-Tag: noindex, nofollow` en `/(.*)` solo si `isPreviewNoindex()` |
| `src/app/layout.tsx` | 26 | `robots`: `{ index: false, follow: false }` si `isPreviewNoindex()`; en producción `{ index: true, follow: true }` |
| `src/app/peliculas/nanoceramica/[tone]/page.tsx`, `src/app/proyectos/page.tsx`, `src/app/proyectos/[slug]/page.tsx` | — | Usan `pageRobots()` en lugar de `index: true` fijo (si no, su metadata pisaría al del layout) |
| `src/app/robots.ts` | 6 | (Ya existía) Fuera de producción, `robots.txt` dice `Disallow: /` |

Ojo: la decisión se toma **al construir** (`next build`). Un deploy hecho con `git push` a `main` se construye con `VERCEL_ENV=production`. Si alguien usa «Promote to Production» sobre un deploy de vista previa, hay que comprobar con `curl` (abajo) que Vercel lo reconstruyó; si sale `noindex` en producción, se regresa al deploy anterior.

No se cambió ninguna variable de entorno ni la configuración del proyecto de Vercel.

## Cómo probarlo

En local:

```bash
# Como producción: sin noindex
VERCEL_ENV=production npm run build && VERCEL_ENV=production npx next start -p 3100
curl -sI http://127.0.0.1:3100/ | grep -i x-robots-tag        # no imprime nada
curl -s  http://127.0.0.1:3100/ | grep -o '<meta name="robots"[^>]*>'   # <meta name="robots" content="index, follow"/>
curl -sI http://127.0.0.1:3100/certificados/ | grep -i x-robots-tag     # x-robots-tag: noindex, nofollow

# Sin VERCEL_ENV (como vista previa): con noindex
npm run build && npx next start -p 3101
curl -sI http://127.0.0.1:3101/ | grep -i x-robots-tag        # x-robots-tag: noindex, nofollow
curl -s  http://127.0.0.1:3101/ | grep -o '<meta name="robots"[^>]*>'   # <meta name="robots" content="noindex, nofollow"/>
```

En Vercel (la vista previa está detrás de Vercel Authentication; usa la liga de acceso):

```bash
curl -sI "https://<url-de-la-vista-previa>/" | grep -i x-robots-tag      # noindex, nofollow
curl -sI https://polarizadoshightech.com/ | grep -i x-robots-tag         # nada (después de publicar, con OK de Fer)
curl -s  https://polarizadoshightech.com/ | grep -c 'noindex'            # 0
```
