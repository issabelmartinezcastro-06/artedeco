/**
 * Servicios de Artedecó.
 *
 * Cada servicio agrupa trabajos que la gente busca de forma parecida, para que
 * cada página tenga contenido propio y útil (y no páginas casi iguales, que Google
 * considera spam de tipo "doorway").
 *
 * Origen: lista del brief de Juanra + descripción de su página de Facebook
 * (papel pintado, vinilos, lacado, restauración de madera, humedades).
 *
 * `fotos` usa las claves de src/content/trabajos.js.
 */

export const servicios = [
  {
    slug: "pintura-interior",
    nombre: "Pintura interior de viviendas",
    nombreCorto: "Pintura interior",
    icono: "PaintRoller",
    tituloSeo: "Pintura interior de viviendas en El Ejido",
    metaDescripcion:
      "Pintamos paredes y techos de pisos, casas y locales en El Ejido y toda la provincia de Almería. Protección de muebles y suelos, preparación de superficies y acabado limpio.",
    resumen:
      "Paredes y techos de pisos, casas y locales, con la preparación que necesita cada superficie para que el acabado dure.",
    intro: [
      "Pintar una vivienda no es solo cambiar de color. Un buen acabado depende de lo que no se ve: proteger muebles y suelos, reparar grietas y desconchones, y elegir la pintura adecuada para cada estancia.",
      "Pintamos viviendas completas o estancias sueltas, con el cuidado de quien trabaja dentro de tu casa.",
    ],
    incluye: [
      "Pintura de paredes y techos en pisos, casas, locales y oficinas",
      "Protección de suelos, muebles, enchufes y carpinterías antes de empezar",
      "Reparación de pequeñas grietas, golpes y agujeros",
      "Imprimación cuando la superficie lo necesita (yeso nuevo, manchas, cambios fuertes de color)",
      "Pintura de puertas, rodapiés y molduras",
      "Recogida y limpieza al terminar cada jornada",
    ],
    senales: [
      "Paredes con marcas, roces o color apagado",
      "Manchas de humo, humedad antigua o nicotina en techos",
      "Una mudanza o una reforma que pide renovar la casa",
      "Ganas de cambiar de color o dar otro aire a una estancia",
    ],
    proceso: [
      { titulo: "Visita y presupuesto", texto: "Vemos el estado de las paredes, medimos y te asesoramos sobre colores y tipo de pintura." },
      { titulo: "Protección", texto: "Cubrimos suelos y muebles y encintamos todo lo que no se pinta." },
      { titulo: "Preparación", texto: "Reparamos, lijamos e imprimamos donde hace falta." },
      { titulo: "Pintura y repaso", texto: "Aplicamos las manos necesarias, revisamos contigo el resultado y dejamos todo limpio." },
    ],
    preguntas: [
      {
        pregunta: "¿Tengo que vaciar la casa para que la pinten?",
        respuesta:
          "No. Basta con despejar los objetos pequeños; los muebles grandes se agrupan en el centro de la estancia y se cubren.",
      },
      {
        pregunta: "¿Me ayudáis a elegir el color?",
        respuesta:
          "Sí. Te orientamos según la luz de cada estancia, el uso que le das y el estilo que buscas.",
      },
    ],
    fotos: ["salonEscalera", "rellano", "pasilloLadrillo"],
    relacionados: ["alisado-paredes-gotele", "papel-pintado-efectos-decorativos"],
  },
  {
    slug: "pintura-exterior-fachadas",
    nombre: "Pintura exterior y fachadas",
    nombreCorto: "Fachadas y exteriores",
    icono: "Building2",
    tituloSeo: "Pintura de fachadas y exteriores en El Ejido",
    metaDescripcion:
      "Pintura y mantenimiento de fachadas, muros y exteriores en El Ejido y Almería. Limpieza, reparación y pinturas preparadas para el sol y la humedad.",
    resumen:
      "Pintura y mantenimiento de fachadas, muros, patios y naves, con materiales preparados para el sol y la humedad de la costa.",
    intro: [
      "La fachada es lo primero que se ve de una vivienda o un edificio, y también lo que más sufre: sol intenso, humedad del mar, polvo y cambios de temperatura.",
      "Una fachada bien preparada y pintada con el producto adecuado protege el edificio y retrasa el siguiente mantenimiento.",
    ],
    incluye: [
      "Pintura de fachadas de viviendas, edificios y naves",
      "Limpieza de la superficie y eliminación de pintura suelta",
      "Reparación de fisuras y desconchones antes de pintar",
      "Pinturas para exterior transpirables y resistentes a la intemperie",
      "Pintura de muros, vallas, patios y zonas comunes",
      "Mantenimiento periódico de fachadas",
    ],
    senales: [
      "Pintura que se descascarilla o se cae en polvo al tocarla",
      "Fisuras, manchas de humedad o verdín",
      "Color desvaído por el sol",
      "Antes de vender o alquilar una vivienda",
    ],
    proceso: [
      { titulo: "Revisión de la fachada", texto: "Comprobamos el estado del soporte, las fisuras y si hay humedades." },
      { titulo: "Limpieza y reparación", texto: "Eliminamos lo que está suelto y reparamos grietas y desperfectos." },
      { titulo: "Imprimación", texto: "Preparamos la superficie para que la pintura agarre y dure." },
      { titulo: "Acabado", texto: "Aplicamos pintura de exterior en las manos necesarias y revisamos el resultado." },
    ],
    preguntas: [
      {
        pregunta: "¿Pintáis también edificios y naves?",
        respuesta:
          "Sí, también trabajamos en edificios y naves. Cada caso lo valoramos en una visita para ver los accesos, los medios necesarios y los plazos.",
      },
    ],
    fotos: ["fachadaEdificio", "naveIndustrial"],
    relacionados: ["impermeabilizacion-terrazas-cubiertas", "tratamientos-humedades-proteccion"],
  },
  {
    slug: "alisado-paredes-gotele",
    nombre: "Alisado de paredes y eliminación de gotelé",
    nombreCorto: "Alisado y gotelé",
    icono: "Layers",
    tituloSeo: "Quitar gotelé y alisar paredes en El Ejido",
    metaDescripcion:
      "Eliminamos el gotelé y alisamos paredes en El Ejido y Almería para conseguir superficies lisas y modernas, listas para pintar o empapelar.",
    resumen:
      "Quitamos o tapamos el gotelé y dejamos las paredes lisas, listas para pintar o empapelar con un acabado actual.",
    intro: [
      "El gotelé fue muy habitual durante años, pero hoy la mayoría de personas prefiere paredes lisas: se ven más amplias, más modernas y se limpian mejor.",
      "Según el tipo de gotelé y el estado de la pared, se puede raspar o cubrir con pasta de alisar. Lo valoramos en la visita para elegir el método que da mejor resultado en tu casa.",
    ],
    incluye: [
      "Valoración del tipo de gotelé y del estado de la pared",
      "Raspado del gotelé cuando es posible",
      "Alisado con pasta en una o varias capas",
      "Lijado fino para dejar la superficie uniforme",
      "Imprimación y pintura final",
      "Protección de la vivienda y limpieza del polvo",
    ],
    senales: [
      "Paredes con gotelé que quieres modernizar",
      "Paredes irregulares que se ven mal con la luz lateral",
      "Antes de colocar papel pintado o un acabado decorativo",
    ],
    proceso: [
      { titulo: "Valoración", texto: "Vemos qué tipo de gotelé hay y si conviene rasparlo o cubrirlo." },
      { titulo: "Protección", texto: "Cubrimos suelos y muebles, porque es un trabajo que genera polvo." },
      { titulo: "Alisado", texto: "Aplicamos y lijamos las capas necesarias hasta dejar la pared lisa." },
      { titulo: "Pintura", texto: "Imprimamos y pintamos con el color que elijas." },
    ],
    preguntas: [
      {
        pregunta: "¿Se puede quitar el gotelé sin hacer obra?",
        respuesta:
          "Sí. Es un trabajo de acabado: no hay que tirar paredes. Sí genera polvo, por eso protegemos la vivienda antes de empezar.",
      },
    ],
    fotos: ["rellano", "salonEscalera"],
    relacionados: ["pintura-interior", "papel-pintado-efectos-decorativos"],
  },
  {
    slug: "papel-pintado-efectos-decorativos",
    nombre: "Papel pintado, efectos y acabados decorativos",
    nombreCorto: "Decoración y efectos",
    icono: "Sparkles",
    tituloSeo: "Papel pintado y efectos decorativos en El Ejido",
    metaDescripcion:
      "Colocación de papel pintado y vinilos, paredes a rayas, efectos metalizados y acabados decorativos especiales en El Ejido y Almería.",
    resumen:
      "Papel pintado, vinilos, rayas, efectos metalizados y acabados especiales para dar personalidad a una pared o a toda la casa.",
    intro: [
      "Una sola pared bien elegida puede cambiar por completo una estancia. Trabajamos papel pintado, vinilos y efectos decorativos para dormitorios, salones, recibidores o locales.",
      "Te ayudamos a escoger el diseño y nos encargamos de preparar la pared para que el resultado quede perfecto: sin juntas visibles, sin burbujas y con el dibujo bien casado.",
    ],
    incluye: [
      "Colocación de papel pintado en paredes completas o de acento",
      "Vinilos decorativos",
      "Paredes a rayas y combinaciones de color",
      "Efectos metalizados y acabados especiales",
      "Murales e ilustraciones sobre pared",
      "Preparación y alisado previo de la superficie",
    ],
    senales: [
      "Quieres destacar el cabecero, el salón o la entrada",
      "Buscas un acabado que no se consigue solo con pintura",
      "Un local o negocio que necesita una imagen propia",
    ],
    proceso: [
      { titulo: "Idea y diseño", texto: "Hablamos de lo que buscas y te orientamos sobre diseños, colores y materiales." },
      { titulo: "Preparación", texto: "Alisamos y sellamos la pared para que el papel o el efecto quede uniforme." },
      { titulo: "Aplicación", texto: "Colocamos el papel casando el dibujo o aplicamos el efecto por capas." },
      { titulo: "Revisión", texto: "Repasamos juntas y remates y dejamos la estancia limpia." },
    ],
    preguntas: [
      {
        pregunta: "¿Tengo que comprar yo el papel pintado?",
        respuesta:
          "Como prefieras. Puedes elegirlo tú o podemos orientarte. Lo importante es calcular bien la cantidad según el dibujo.",
      },
    ],
    fotos: [
      "papelHojasDoradas",
      "efectoMetalizado",
      "muralSkyline",
      "rayasGrises",
      "papelTropical",
      "papelCirculos",
    ],
    relacionados: ["pintura-interior", "alisado-paredes-gotele"],
  },
  {
    slug: "barnizado-tratamiento-madera",
    nombre: "Barnizado, lacado y tratamiento de madera",
    nombreCorto: "Madera",
    icono: "TreePine",
    tituloSeo: "Barnizado, lacado y tratamiento de madera en El Ejido",
    metaDescripcion:
      "Barnizado, lacado, restauración y protección de puertas, muebles, vigas y madera exterior en El Ejido y Almería.",
    resumen:
      "Barnizado, lacado, restauración y protección de puertas, muebles, vigas, pérgolas y carpintería exterior.",
    intro: [
      "La madera necesita cuidados distintos a los de una pared. Dentro de casa queremos que luzca; fuera, que aguante el sol y la humedad sin agrietarse ni perder el color.",
      "Renovamos puertas, muebles y elementos de madera con barniz, laca o tratamientos protectores, según el uso y el acabado que busques.",
    ],
    incluye: [
      "Barnizado de puertas, ventanas, vigas y muebles",
      "Lacado de muebles y puertas (por ejemplo, en blanco)",
      "Restauración de madera antigua o deteriorada",
      "Lijado y preparación de la superficie",
      "Tratamientos protectores para madera exterior",
      "Mantenimiento de pérgolas, porches y vallas de madera",
    ],
    senales: [
      "Barniz agrietado, pegajoso o que se levanta",
      "Madera exterior gris o reseca por el sol",
      "Muebles o puertas que quieres renovar sin cambiarlos",
    ],
    proceso: [
      { titulo: "Diagnóstico", texto: "Vemos el tipo de madera, el acabado que tiene y su estado." },
      { titulo: "Preparación", texto: "Lijamos, decapamos si hace falta y reparamos desperfectos." },
      { titulo: "Tratamiento", texto: "Aplicamos protector, fondo o tapaporos según el caso." },
      { titulo: "Acabado", texto: "Barniz o laca en las manos necesarias, con lijado entre capas." },
    ],
    preguntas: [
      {
        pregunta: "¿Se puede lacar un mueble de madera barnizada?",
        respuesta:
          "Sí, con la preparación adecuada: lijado y una imprimación que permita que la laca agarre bien.",
      },
    ],
    fotos: ["mesaComedorLacada", "mesaCentroLacada"],
    relacionados: ["pintura-interior", "tratamientos-humedades-proteccion"],
  },
  {
    slug: "impermeabilizacion-terrazas-cubiertas",
    nombre: "Impermeabilización de terrazas y cubiertas",
    nombreCorto: "Impermeabilización",
    icono: "Umbrella",
    tituloSeo: "Impermeabilización de terrazas y cubiertas en El Ejido",
    metaDescripcion:
      "Impermeabilizamos terrazas, azoteas y cubiertas con caucho y otros sistemas en El Ejido y Almería para evitar filtraciones y goteras.",
    resumen:
      "Terrazas, azoteas y cubiertas protegidas con caucho y otros sistemas para evitar filtraciones y goteras.",
    intro: [
      "Una terraza o una azotea sin impermeabilizar acaba dejando pasar el agua: aparecen manchas en el techo de la planta de abajo, desconchones y, con el tiempo, daños mayores.",
      "Impermeabilizamos con caucho y con otros sistemas, según el estado de la superficie y el uso que se le da.",
    ],
    incluye: [
      "Revisión del estado de la terraza o cubierta",
      "Limpieza y reparación de grietas y juntas",
      "Impermeabilización con caucho",
      "Otros sistemas impermeabilizantes según cada caso",
      "Refuerzo en puntos críticos: sumideros, petos y encuentros con paredes",
      "Mantenimiento de impermeabilizaciones existentes",
    ],
    senales: [
      "Manchas de humedad o goteras en el techo de la planta inferior",
      "Grietas o baldosas sueltas en la terraza",
      "Una impermeabilización antigua agrietada o despegada",
    ],
    proceso: [
      { titulo: "Revisión", texto: "Localizamos grietas, juntas abiertas y puntos por donde puede entrar el agua." },
      { titulo: "Preparación", texto: "Limpiamos a fondo y reparamos el soporte." },
      { titulo: "Impermeabilización", texto: "Aplicamos el sistema elegido en las capas necesarias, reforzando los puntos críticos." },
      { titulo: "Comprobación", texto: "Revisamos que toda la superficie quede cubierta y bien rematada." },
    ],
    preguntas: [
      {
        pregunta: "¿Hay que levantar las baldosas para impermeabilizar?",
        respuesta:
          "Depende del estado de la terraza y del sistema. Lo valoramos en la visita y te explicamos las opciones.",
      },
    ],
    fotos: [],
    relacionados: ["pintura-exterior-fachadas", "tratamientos-humedades-proteccion"],
  },
  {
    slug: "tratamientos-humedades-proteccion",
    nombre: "Tratamiento de humedades y protección de superficies",
    nombreCorto: "Humedades y protección",
    icono: "ShieldCheck",
    tituloSeo: "Tratamiento de humedades y protección de superficies en El Ejido",
    metaDescripcion:
      "Detección y tratamiento de humedades, pinturas antimoho y protección de paredes, suelos y superficies en El Ejido y Almería.",
    resumen:
      "Detectamos el origen de la humedad, tratamos la superficie y la protegemos para que el problema no vuelva.",
    intro: [
      "Pintar encima de una humedad sin tratarla solo la esconde unas semanas. Primero hay que entender de dónde viene: condensación, filtración o capilaridad.",
      "Detectamos el tipo de humedad, tratamos la superficie y aplicamos productos de protección para paredes, techos y otras superficies.",
    ],
    incluye: [
      "Detección del tipo y origen de la humedad",
      "Limpieza y tratamiento de moho",
      "Pinturas y revestimientos antihumedad y antimoho",
      "Protección de superficies interiores y exteriores",
      "Recomendaciones para evitar que la humedad vuelva",
    ],
    senales: [
      "Manchas negras de moho en esquinas, techos o baños",
      "Pintura con burbujas o que se abomba",
      "Olor a humedad o salitre en la parte baja de las paredes",
    ],
    proceso: [
      { titulo: "Diagnóstico", texto: "Identificamos si es condensación, filtración o humedad que sube del suelo." },
      { titulo: "Tratamiento", texto: "Eliminamos el moho y saneamos la superficie." },
      { titulo: "Protección", texto: "Aplicamos productos específicos según el tipo de humedad." },
      { titulo: "Acabado", texto: "Pintamos con un producto adecuado y te explicamos cómo mantenerlo." },
    ],
    preguntas: [
      {
        pregunta: "¿La pintura antihumedad soluciona cualquier humedad?",
        respuesta:
          "No siempre. Funciona bien en muchos casos de condensación, pero si el agua entra desde fuera hay que tratar primero el origen. Por eso empezamos con un diagnóstico.",
      },
    ],
    fotos: ["banoAntesDespues"],
    relacionados: ["impermeabilizacion-terrazas-cubiertas", "pintura-exterior-fachadas"],
  },
];

export function obtenerServicio(slug) {
  return servicios.find((s) => s.slug === slug) ?? null;
}
