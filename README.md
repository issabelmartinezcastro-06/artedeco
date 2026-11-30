# Artedecó — web de pintura, decoración y acabados

Web de Artedecó (artedecó.com), marca comercial de Pinturas Juanra (El Ejido, Almería).

Next.js 16 (App Router) · React 19 · JavaScript · Tailwind CSS 4 · shadcn/ui (Base UI) · Lucide · GSAP · Motion.

## Arrancar en local

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compilación de producción
npm run lint
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, WhatsApp, correo, horario, dirección, datos legales, redes | `src/config/site.js` |
| Servicios (textos, lo que incluye, preguntas, fotos) | `src/content/servicios.js` |
| Fotos de trabajos y sus textos alternativos | `src/content/trabajos.js` + `src/assets/trabajos/` |
| Zonas de servicio | `src/content/zonas.js` |
| Menú | `src/content/navegacion.js` |
| Logotipo (carta de colores) | `src/components/marca/Logotipo.jsx` |
| Favicon, iconos y archivos para imprimir | `node marca/generar-marca.cjs` (los archivos para imprimir salen en `marca/exportados/`) |
| Colores y tipografía | `src/app/globals.css` y `src/app/layout.js` |

Regla: **no inventar datos**. Lo que no esté confirmado se deja en `null` y la web no lo muestra.

## Antes de publicar con dominio

1. En Vercel → Settings → Environment Variables, añade `NEXT_PUBLIC_SITE_URL` con el dominio definitivo: `https://xn--artedec-r0a.com` (es artedecó.com escrito en punycode, el formato que entienden los navegadores y Google; sin barra final) y vuelve a desplegar.
   Mientras no exista, todas las páginas llevan `noindex` y no se publica el sitemap, para que Google no indexe la dirección provisional de vercel.app.
2. Completa en `src/config/site.js` los datos marcados como `[PENDIENTE]` (NIF, domicilio fiscal, horario…).
3. Revisa los textos legales (aviso legal, privacidad, cookies) con un asesor.
4. Alta del dominio en Google Search Console y envío de `/sitemap.xml`.
5. Valida los datos estructurados en https://search.google.com/test/rich-results

## SEO: Artedecó y Pinturas Juanra

- La marca visible es Artedecó. El pie de página indica que Artedecó es una marca comercial de Pinturas Juanra (dato legal real).
- Los datos estructurados (`src/lib/datos-estructurados.js`) usan `legalName` y `alternateName` con "Pinturas Juanra".
- No se usa "antes conocido como…" hasta que se decida cómo comunicar el cambio de marca.
- No hay reseñas ni valoraciones en los datos estructurados.

Cada `git push` a `main` despliega automáticamente en Vercel.
