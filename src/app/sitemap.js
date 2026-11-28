import { urlAbsoluta } from "@/config/site";
import { servicios } from "@/content/servicios";
import { zonasConPagina } from "@/content/zonas";

/**
 * sitemap.xml — lista de páginas que queremos que Google conozca.
 * Solo páginas indexables (las legales llevan noindex y no se incluyen).
 * Google ignora "priority" y "changefreq", así que no se usan.
 */
export default function sitemap() {
  const rutas = [
    "/",
    "/servicios",
    ...servicios.map((s) => `/servicios/${s.slug}`),
    "/trabajos",
    "/sobre-nosotros",
    ...zonasConPagina.map((z) => `/zonas/${z.slug}`),
    "/presupuesto",
  ];
  return rutas.map((ruta) => ({ url: urlAbsoluta(ruta) }));
}
