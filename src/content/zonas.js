/**
 * Zonas de servicio.
 *
 * Confirmado por Isabel (28/11/2026): base en El Ejido y servicio en toda la
 * provincia de Almería, sin límite de desplazamiento.
 * Regla del brief: no inventar localidades concretas.
 *
 * `tipo`: "localidad" (City en los datos para Google) o "provincia" (AdministrativeArea).
 *
 * Para añadir una localidad con página propia más adelante:
 *  1. Copia un bloque y cambia los datos.
 *  2. Escribe una introducción PROPIA (no copies otra cambiando el nombre):
 *     Google considera spam las páginas casi iguales por localidad.
 *  3. Si aún no tienes texto propio, pon `pagina: false`. La zona entrará en
 *     los datos para Google, pero sin página propia.
 */
export const zonas = [
  {
    slug: "el-ejido",
    nombre: "El Ejido",
    tipo: "localidad",
    antetitulo: "Nuestra base · Almería",
    principal: true,
    pagina: true,
    mapa: {
      vista: "poniente",
      destacado: "El Ejido",
      consulta: "Poniente Almeriense, Almería",
      titulo: "Nuestra zona: el Poniente de Almería",
      texto: "Nuestra base está en El Ejido y trabajamos en todo el Poniente de Almería. También nos desplazamos al resto de la provincia.",
    },
    tituloSeo: "Pintores en El Ejido",
    metaDescripcion:
      "Empresa de pintura y decoración con base en El Ejido: pintura de viviendas, fachadas, alisado de paredes, papel pintado, madera e impermeabilización. Pide presupuesto.",
    entradilla:
      "Pintura, decoración y acabados profesionales para viviendas, edificios y locales de El Ejido, nuestra base de trabajo.",
    intro: [
      "El Ejido es nuestra base. Conocemos sus viviendas, sus edificios y lo que el clima de la zona exige a una pintura.",
      "Aquí el sol es intenso casi todo el año, y la humedad del mar llega a buena parte del municipio. Por eso elegimos materiales que aguanten esas condiciones, sobre todo en fachadas, terrazas y madera exterior.",
      "Desde El Ejido nos desplazamos también a cualquier localidad de la provincia de Almería.",
    ],
  },
  {
    slug: "almeria",
    nombre: "Almería",
    tipo: "provincia",
    antetitulo: "Toda la provincia",
    principal: false,
    pagina: true,
    mapa: {
      vista: "provincia",
      consulta: "Provincia de Almería",
      titulo: "Dónde trabajamos",
      texto: "Trabajamos en cualquier punto de la provincia de Almería, sin límite de desplazamiento. Nuestra base está en el Poniente.",
    },
    tituloSeo: "Pintores en Almería: servicio en toda la provincia",
    metaDescripcion:
      "Pintores profesionales en toda la provincia de Almería, con base en El Ejido. Pintura de viviendas y fachadas, decoración, madera e impermeabilización. Sin límite de desplazamiento.",
    entradilla:
      "Con base en El Ejido, realizamos trabajos de pintura, decoración y acabados en toda la provincia de Almería, sin límite de desplazamiento.",
    intro: [
      "Trabajamos en cualquier localidad de la provincia de Almería: en la costa, en el interior, en ciudades y en pueblos. Tu obra no queda fuera por la distancia.",
      "La provincia tiene condiciones muy distintas según la zona: salitre y humedad cerca del mar, sol y fuertes cambios de temperatura en el interior. Antes de presupuestar, vemos el estado real de cada superficie y elegimos los materiales adecuados para ese entorno.",
      "Coordinamos la visita y los días de trabajo contigo para que el desplazamiento no afecte al ritmo de la obra.",
    ],
  },
];

export const zonasConPagina = zonas.filter((z) => z.pagina);

export function obtenerZona(slug) {
  return zonas.find((z) => z.slug === slug && z.pagina) ?? null;
}
