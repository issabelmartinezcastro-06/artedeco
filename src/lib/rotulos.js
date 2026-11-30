/**
 * Coloca todos los nombres de un mapa sin que se pisen.
 * Cada nombre intenta ir sobre su municipio; si no cabe, se parte en dos líneas o se
 * aparta lo mínimo posible (el mapa dibuja entonces una línea fina hasta su sitio).
 * Todas las medidas van en píxeles de pantalla.
 */

const ANCHO_LETRA = 0.56; // ancho medio de una letra en negrita, respecto al tamaño de la fuente
const INTERLINEA = 1.1;

/** Formas de escribir un nombre: en una línea y, si se puede, partido por un espacio o un guion */
export function variantes(nombre) {
  const cortes = [...nombre.matchAll(/[ -]/g)].map((c) => c.index);
  if (!cortes.length) return [[nombre]];
  const medio = nombre.length / 2;
  const corte = cortes.sort((a, b) => Math.abs(a - medio) - Math.abs(b - medio))[0];
  return [[nombre], [nombre.slice(0, corte + 1).trim(), nombre.slice(corte + 1)]];
}

// Posiciones que se prueban alrededor del punto, de la más cercana a la más lejana
const DESPLAZAMIENTOS = [[0, 0]];
for (let radio = 3; radio <= 150; radio += 3) {
  const pasos = Math.max(8, Math.round(radio / 3));
  for (let i = 0; i < pasos; i++) {
    const angulo = (i / pasos) * 2 * Math.PI;
    DESPLAZAMIENTOS.push([radio * Math.cos(angulo), radio * Math.sin(angulo)]);
  }
}

const solape = (a, b) =>
  Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));

/**
 * @param {{ nombre: string, x: number, y: number, prioridad: number }[]} puntos  se colocan primero los de mayor prioridad
 * @param {{ tamano: number, limites: number[], ocupado?: number[][] }} opciones  cajas como [x0, y0, x1, y1]
 */
export function colocarRotulos(puntos, { tamano, limites, ocupado = [] }) {
  const cajas = [...ocupado];
  return [...puntos]
    .sort((a, b) => b.prioridad - a.prioridad)
    .map((punto) => {
      let mejor;
      for (const lineas of variantes(punto.nombre)) {
        const ancho = Math.max(...lineas.map((l) => l.length)) * ANCHO_LETRA * tamano + 3;
        const alto = lineas.length * INTERLINEA * tamano;
        for (const [dx, dy] of DESPLAZAMIENTOS) {
          // Partir en dos líneas "cuesta" un poco: solo se hace si evita apartar el nombre
          const coste = Math.hypot(dx, dy) + (lineas.length - 1) * 5;
          if (mejor && mejor.choque === 0 && coste >= mejor.coste) break;
          const x = punto.x + dx;
          const y = punto.y + dy;
          const caja = [x - ancho / 2, y - alto / 2, x + ancho / 2, y + alto / 2];
          if (caja[0] < limites[0] || caja[1] < limites[1] || caja[2] > limites[2] || caja[3] > limites[3]) continue;
          const choque = cajas.reduce((total, otra) => total + solape(caja, otra), 0);
          if (!mejor || choque < mejor.choque || (choque === mejor.choque && coste < mejor.coste)) {
            mejor = { ...punto, lineas, x, y, caja, choque, coste, origen: [punto.x, punto.y], apartado: Math.hypot(dx, dy) };
          }
        }
      }
      cajas.push(mejor.caja);
      return mejor;
    });
}
