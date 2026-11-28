/**
 * Zonas de servicio.
 *
 * Regla del brief: no inventar localidades. Solo El Ejido está confirmada.
 *
 * Para añadir una zona nueva cuando Juanra la confirme:
 *  1. Copia el bloque de El Ejido y cambia los datos.
 *  2. Escribe una introducción PROPIA (no copies la de El Ejido cambiando el
 *     nombre): Google considera spam las páginas casi iguales por localidad.
 *  3. Si aún no tienes texto propio, pon `pagina: false`. La zona aparecerá en
 *     la lista de zonas y en los datos para Google, pero sin página propia.
 */
export const zonas = [
  {
    slug: "el-ejido",
    nombre: "El Ejido",
    provincia: "Almería",
    principal: true,
    pagina: true,
    tituloSeo: "Pintores en El Ejido",
    metaDescripcion:
      "Empresa de pintura y decoración en El Ejido: pintura de viviendas, fachadas, alisado de paredes, papel pintado, madera e impermeabilización. Pide presupuesto.",
    intro: [
      "El Ejido es nuestra base y donde hacemos la mayor parte de nuestros trabajos. Conocemos sus viviendas, sus edificios y lo que el clima de la zona exige a una pintura.",
      "Aquí el sol es intenso casi todo el año, y la humedad del mar llega a buena parte del municipio. Por eso elegimos materiales que aguanten esas condiciones, sobre todo en fachadas, terrazas y madera exterior.",
    ],
  },
];

export const zonasConPagina = zonas.filter((z) => z.pagina);

export function obtenerZona(slug) {
  return zonas.find((z) => z.slug === slug && z.pagina) ?? null;
}
