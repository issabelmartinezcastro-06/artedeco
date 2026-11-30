/**
 * Datos estructurados (JSON-LD) para Google.
 *
 * Reglas de Google que seguimos:
 *  - Solo describimos lo que también se ve en la página.
 *  - Nada de reseñas, valoraciones ni datos inventados.
 *  - Los datos que faltan (null) simplemente no se incluyen.
 *
 * Validar: https://search.google.com/test/rich-results
 *          https://validator.schema.org/
 */
import { site, urlAbsoluta } from "@/config/site";
import { servicios } from "@/content/servicios";
import { zonas } from "@/content/zonas";

const ID_NEGOCIO = urlAbsoluta("/#negocio");
const ID_WEB = urlAbsoluta("/#web");

/** Quita claves con valor null/undefined o listas vacías */
function limpiar(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v != null && !(Array.isArray(v) && v.length === 0))
  );
}

/** Zonas: localidades como City y la provincia como AdministrativeArea */
function areaServida() {
  return zonas.map((z) => ({
    "@type": z.tipo === "provincia" ? "AdministrativeArea" : "City",
    name: z.tipo === "provincia" ? `Provincia de ${z.nombre}` : z.nombre,
  }));
}

export function esquemaNegocio({ imagen } = {}) {
  const { contacto, direccion, redes } = site;
  return limpiar({
    "@context": "https://schema.org",
    // HousePainter: tipo de schema.org para empresas de pintura (variante de LocalBusiness)
    "@type": "HousePainter",
    "@id": ID_NEGOCIO,
    name: site.nombre,
    legalName: site.nombreLegal,
    // Nombre por el que también se conoce al negocio (página de Facebook "Pinturas JuanRa")
    alternateName: site.nombreLegal,
    description: site.descripcion,
    url: urlAbsoluta("/"),
    // Logo cuadrado sobre blanco (se genera con marca/generar-marca.cjs)
    logo: urlAbsoluta("/logo-artedeco.png"),
    image: imagen ? urlAbsoluta(imagen) : null,
    telephone: contacto.telefono,
    email: contacto.email,
    address: limpiar({
      "@type": "PostalAddress",
      streetAddress: direccion.calle,
      postalCode: direccion.codigoPostal,
      addressLocality: direccion.localidad,
      addressRegion: direccion.provincia,
      addressCountry: direccion.pais,
    }),
    areaServed: areaServida(),
    openingHoursSpecification: contacto.horarioGoogle && {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: contacto.horarioGoogle.dias,
      opens: contacto.horarioGoogle.abre,
      closes: contacto.horarioGoogle.cierra,
    },
    sameAs: [redes.facebook, redes.instagram, redes.perfilEmpresaGoogle].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de pintura y decoración",
      itemListElement: servicios.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.nombre,
          url: urlAbsoluta(`/servicios/${s.slug}`),
        },
      })),
    },
  });
}

/** Nombre del sitio en Google: solo en la portada */
export function esquemaWeb() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID_WEB,
    name: site.nombre,
    url: urlAbsoluta("/"),
    inLanguage: site.idioma,
    publisher: { "@id": ID_NEGOCIO },
  };
}

export function esquemaServicio(servicio) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: servicio.nombre,
    description: servicio.metaDescripcion,
    url: urlAbsoluta(`/servicios/${servicio.slug}`),
    serviceType: servicio.nombre,
    provider: { "@id": ID_NEGOCIO },
    areaServed: areaServida(),
  };
}

/** Migas de pan: [{ nombre, ruta }] */
export function esquemaMigas(migas) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: migas.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.nombre,
      item: urlAbsoluta(m.ruta),
    })),
  };
}
