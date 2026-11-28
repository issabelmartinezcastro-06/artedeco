import { site, urlAbsoluta } from "@/config/site";

/**
 * robots.txt — instrucciones para los robots de los buscadores.
 *
 * No bloqueamos nada: si bloqueáramos la web aquí, Google no podría leer el
 * "noindex" de cada página. Mientras no haya dominio definitivo, las páginas
 * llevan noindex (ver layout.js) y no se publica el sitemap.
 */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.indexable ? { sitemap: urlAbsoluta("/sitemap.xml") } : {}),
  };
}
