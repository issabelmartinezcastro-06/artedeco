/**
 * DATOS DEL NEGOCIO — único archivo que hay que tocar para completar o cambiar datos.
 *
 * Regla: nunca inventar. Si un dato no está confirmado, se deja en `null`
 * y la web simplemente no lo muestra (ni a las personas ni a Google).
 *
 * Origen de cada dato:
 *  - [brief]     → peticiones de Juanra para el proyecto.
 *  - [facebook]  → página pública "Pinturas JuanRa" (revisada el 28/11/2026).
 *  - [tarjeta]   → tarjeta de visita antigua encontrada en la carpeta de contenido.
 *  - [PENDIENTE] → falta que Juanra lo confirme o lo facilite.
 */

/**
 * Dominio definitivo (p. ej. "https://www.ejemplo.es"), SIN barra final.
 * Se define con la variable de entorno NEXT_PUBLIC_SITE_URL en Vercel.
 * Mientras no exista, la web NO se deja indexar en Google (ver src/app/robots.js),
 * para que Google no guarde la dirección provisional de vercel.app.
 */
const dominioDefinitivo = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null;

const urlProvisional = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const site = {
  /** Marca visible en toda la web [brief; Isabel, 04/12/2026: Artedecco, igual que el dominio] */
  nombre: "Artedecco",
  /** Dominio tal y como se lee [Isabel, 04/12/2026: sustituye a artedecó.com] */
  dominioVisible: "artedecco.com",
  /** Nombre con el que la empresa sigue registrada y trabajando legalmente [brief] */
  nombreLegal: "Pinturas Juanra",
  /** Frase corta de marca */
  lema: "Pintura, decoración y acabados profesionales",
  /** Zona de trabajo [Isabel, 28/11/2026]: toda la provincia, sin límite de desplazamiento */
  cobertura: "Con base en El Ejido, trabajamos en toda la provincia de Almería",
  descripcion:
    "Empresa de pintura y decoración con base en El Ejido y servicio en toda la provincia de Almería: pintura interior y exterior, fachadas, alisado de paredes y eliminación de gotelé, papel pintado, efectos decorativos, barnizado de madera e impermeabilización de terrazas.",

  url: dominioDefinitivo ?? urlProvisional,
  /** true solo cuando ya hay dominio definitivo configurado */
  indexable: Boolean(dominioDefinitivo),
  idioma: "es-ES",

  /** Persona al frente del negocio */
  responsable: {
    nombreCorto: "Juanra",
    nombreCompleto: "Juan Ramón Martínez Gómez", // [tarjeta], confirmado como titular legal [Isabel, 30/11/2026]
  },

  contacto: {
    /** Formato internacional sin espacios, para enlaces tel: y WhatsApp */
    telefono: "+34673496242", // [facebook] + [tarjeta]
    telefonoVisible: "673 49 62 42",
    whatsapp: "34673496242", // [facebook] el botón de WhatsApp de la página usa este número
    email: "rubendoblas0425@gmail.com", // [Isabel, 28/11/2026]
    horario: "Horario: de lunes a sábado, de 9:00 a 20:00", // [Isabel, 30/11/2026]
    /** El mismo horario para Google. Si cambia uno, cambia el otro. */
    horarioGoogle: {
      dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      abre: "09:00",
      cierra: "20:00",
    },
  },

  /**
   * Dirección física. [PENDIENTE]
   * Si el negocio no atiende al público en un local, se puede dejar sin dirección
   * y trabajar solo con "zona de servicio" (así lo recomienda Google para
   * negocios que se desplazan a casa del cliente).
   */
  direccion: {
    calle: null,
    codigoPostal: null,
    localidad: "El Ejido", // [brief]
    provincia: "Almería", // [brief]
    region: "Andalucía",
    pais: "ES",
  },

  /** Datos legales para el aviso legal y la privacidad */
  legal: {
    titular: "Juan Ramón Martínez Gómez", // [Isabel, 30/11/2026]
    nif: "53708685M", // [Isabel, 30/11/2026]
    domicilioFiscal: "Plaza La Petanca, n.º 9, 1.º C, 04710 Santa María del Águila, El Ejido (Almería)", // [Isabel, 30/11/2026] solo para las páginas legales
  },

  redes: {
    facebook: "https://www.facebook.com/people/Pinturas-JuanRa/100064207111939/", // [facebook]
    instagram: null, // [PENDIENTE]
    perfilEmpresaGoogle: null, // [PENDIENTE] enlace a la ficha de Google Maps
  },
};

/** Enlace a WhatsApp con un mensaje opcional ya escrito */
export function enlaceWhatsApp(mensaje) {
  if (!site.contacto.whatsapp) return null;
  const base = `https://wa.me/${site.contacto.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

export function enlaceTelefono() {
  return site.contacto.telefono ? `tel:${site.contacto.telefono}` : null;
}

export function urlAbsoluta(ruta = "/") {
  return new URL(ruta, site.url).toString();
}
