/**
 * Fotos de trabajos reales de Juanra (carpeta de contenido + página de Facebook).
 *
 * - Importar la imagen de forma estática permite a Next.js conocer su tamaño,
 *   evitar saltos de diseño al cargar y servirla en WebP/AVIF a cada pantalla.
 * - `alt` describe lo que se ve: ayuda a personas con lector de pantalla y a
 *   Google Imágenes. Sin rellenar con palabras clave.
 * - `publicada: false` oculta la foto sin borrarla.
 * - Las fotos ya no tienen metadatos EXIF (se quitaron al optimizarlas): no
 *   revelan la ubicación GPS de las casas de los clientes.
 */
import mesaComedorLacada from "@/assets/trabajos/mesa-comedor-lacada-blanco.jpg";
import salonEscalera from "@/assets/trabajos/salon-escalera-pintura-interior.jpg";
import mesaCentroLacada from "@/assets/trabajos/mesa-centro-lacada-blanco.jpg";
import fachadaEdificio from "@/assets/trabajos/fachada-edificio-gris-blanco.jpg";
import papelHojasDoradas from "@/assets/trabajos/papel-pintado-hojas-doradas.jpg";
import dormitorioAntesDespues from "@/assets/trabajos/dormitorio-antes-despues-papel-pintado.jpg";
import dormitorioPapelHojas from "@/assets/trabajos/dormitorio-papel-pintado-hojas.jpg";
import rayasGrises from "@/assets/trabajos/dormitorio-pared-rayas-grises.jpg";
import pasilloLadrillo from "@/assets/trabajos/pasillo-pared-ladrillo-blanco.jpg";
import recibidorLadrillo from "@/assets/trabajos/recibidor-pared-ladrillo-blanco.jpg";
import rellano from "@/assets/trabajos/rellano-pintura-interior.jpg";
import salonAntesDespues from "@/assets/trabajos/salon-antes-despues.jpg";
import dormitorioRayas from "@/assets/trabajos/dormitorio-rayas-grises.jpg";
import papelCirculos from "@/assets/trabajos/papel-pintado-circulos-rojos.jpg";
import banoAntesDespues from "@/assets/trabajos/bano-antes-despues.jpg";
import dormitorioPapelGris from "@/assets/trabajos/dormitorio-papel-pintado-gris.jpg";
import salonPapelFloral from "@/assets/trabajos/salon-papel-pintado-floral.jpg";
import efectoMetalizado from "@/assets/trabajos/pared-efecto-metalizado.jpg";
import papelTropical from "@/assets/trabajos/salon-papel-pintado-tropical.jpg";
import papelHojasGrises from "@/assets/trabajos/pared-papel-pintado-hojas-grises.jpg";
import dormitorioPapelRamas from "@/assets/trabajos/dormitorio-papel-pintado-ramas.jpg";
import naveIndustrial from "@/assets/trabajos/nave-industrial-fachada-azul.jpg";
import muralSkyline from "@/assets/trabajos/mural-skyline-ciudad.jpg";

export const categorias = [
  { id: "todos", nombre: "Todos" },
  { id: "interior", nombre: "Interiores" },
  { id: "decoracion", nombre: "Papel pintado y efectos" },
  { id: "exterior", nombre: "Fachadas y exteriores" },
  { id: "madera", nombre: "Madera y lacados" },
  { id: "antes-despues", nombre: "Antes y después" },
];

export const trabajos = {
  muralSkyline: {
    imagen: muralSkyline,
    alt: "Mural de una ciudad con rascacielos de colores pintado sobre una pared de ladrillo blanco",
    titulo: "Mural decorativo sobre ladrillo",
    categoria: "decoracion",
  },
  papelHojasDoradas: {
    imagen: papelHojasDoradas,
    alt: "Pared de salón con papel pintado de hojas doradas sobre fondo blanco",
    titulo: "Papel pintado de hojas doradas",
    categoria: "decoracion",
  },
  efectoMetalizado: {
    imagen: efectoMetalizado,
    alt: "Pared con efecto decorativo metalizado en tonos plata",
    titulo: "Efecto metalizado",
    categoria: "decoracion",
  },
  dormitorioAntesDespues: {
    imagen: dormitorioAntesDespues,
    alt: "Antes y después de un dormitorio: de pared granate a papel pintado gris y blanco",
    titulo: "Dormitorio renovado",
    categoria: "antes-despues",
  },
  salonAntesDespues: {
    imagen: salonAntesDespues,
    alt: "Antes y después de un salón: de papel con círculos rojos a pared clara con acabado de ladrillo",
    titulo: "Salón renovado",
    categoria: "antes-despues",
  },
  banoAntesDespues: {
    imagen: banoAntesDespues,
    alt: "Antes y después de un baño: de alicatado marrón a paredes blancas",
    titulo: "Baño renovado",
    categoria: "antes-despues",
  },
  fachadaEdificio: {
    imagen: fachadaEdificio,
    alt: "Fachada de un edificio de viviendas en esquina pintada en gris y blanco",
    titulo: "Fachada de edificio",
    categoria: "exterior",
  },
  naveIndustrial: {
    imagen: naveIndustrial,
    alt: "Nave industrial con la fachada pintada en azul",
    titulo: "Fachada de nave",
    categoria: "exterior",
    // PENDIENTE: se ve el rótulo de otra empresa. Publicar solo con su permiso o recortando el rótulo.
    publicada: false,
  },
  salonEscalera: {
    imagen: salonEscalera,
    alt: "Salón diáfano recién pintado en gris claro con escalera metálica negra",
    titulo: "Salón con escalera",
    categoria: "interior",
  },
  rellano: {
    imagen: rellano,
    alt: "Rellano pintado en blanco con barandilla de cristal y espejo de ratán",
    titulo: "Rellano en blanco",
    categoria: "interior",
  },
  pasilloLadrillo: {
    imagen: pasilloLadrillo,
    alt: "Pasillo con pared de ladrillo blanco y barandilla de cristal",
    titulo: "Pared de ladrillo blanco",
    categoria: "interior",
  },
  recibidorLadrillo: {
    imagen: recibidorLadrillo,
    alt: "Recibidor con pared de ladrillo blanco, consola de madera y espejos de ratán",
    titulo: "Recibidor",
    categoria: "interior",
  },
  rayasGrises: {
    imagen: rayasGrises,
    alt: "Dormitorio con pared de rayas horizontales grises y blancas",
    titulo: "Pared a rayas",
    categoria: "decoracion",
  },
  dormitorioRayas: {
    imagen: dormitorioRayas,
    alt: "Dormitorio con cabecero de rayas grises y cortinas estampadas",
    titulo: "Dormitorio a rayas",
    categoria: "decoracion",
  },
  papelTropical: {
    imagen: papelTropical,
    alt: "Salón con pared de papel pintado tropical de hojas en tonos oscuros",
    titulo: "Papel pintado tropical",
    categoria: "decoracion",
  },
  papelCirculos: {
    imagen: papelCirculos,
    alt: "Pared con papel pintado de círculos rojos sobre fondo blanco",
    titulo: "Papel pintado geométrico",
    categoria: "decoracion",
  },
  dormitorioPapelHojas: {
    imagen: dormitorioPapelHojas,
    alt: "Dormitorio con pared de cabecero en papel pintado de hojas grises",
    titulo: "Cabecero con papel pintado",
    categoria: "decoracion",
  },
  dormitorioPapelGris: {
    imagen: dormitorioPapelGris,
    alt: "Dormitorio juvenil luminoso con paredes en tonos claros",
    titulo: "Dormitorio en tonos claros",
    categoria: "interior",
  },
  salonPapelFloral: {
    imagen: salonPapelFloral,
    alt: "Salón con papel pintado floral en gris y muebles blancos",
    titulo: "Papel pintado floral",
    categoria: "decoracion",
  },
  papelHojasGrises: {
    imagen: papelHojasGrises,
    alt: "Pared con papel pintado de palmeras en gris, recién colocado",
    titulo: "Papel pintado de palmeras",
    categoria: "decoracion",
  },
  dormitorioPapelRamas: {
    imagen: dormitorioPapelRamas,
    alt: "Dormitorio con papel pintado de ramas en gris y cabecero acolchado",
    titulo: "Papel pintado de ramas",
    categoria: "decoracion",
  },
  mesaComedorLacada: {
    imagen: mesaComedorLacada,
    alt: "Mesa de comedor y sillas de madera lacadas en blanco con vetas envejecidas",
    titulo: "Mesa de comedor lacada",
    categoria: "madera",
  },
  mesaCentroLacada: {
    imagen: mesaCentroLacada,
    alt: "Mesa de centro de madera lacada en blanco con acabado envejecido",
    titulo: "Mesa de centro lacada",
    categoria: "madera",
  },
};

/** Lista de trabajos visibles, en el orden en que se definen arriba */
export const trabajosPublicados = Object.entries(trabajos)
  .filter(([, t]) => t.publicada !== false)
  .map(([clave, t]) => ({ clave, ...t }));

export function fotosDe(claves = []) {
  return claves.map((c) => trabajos[c]).filter((t) => t && t.publicada !== false);
}
