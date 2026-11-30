/**
 * Convierte los contornos (OpenStreetMap, licencia ODbL) en los trazos SVG del mapa.
 * Uso: node marca/mapa/generar-mapa.cjs  →  escribe src/content/mapa-datos.js
 */
const fs = require("fs");
const path = require("path");
const leer = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, f), "utf-8")).features;

const anillos = (g) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates).map((p) => p[0]);
const K = Math.cos((37 * Math.PI) / 180); // corrige la deformación a la latitud de Almería

/** Proyección que encaja una caja de coordenadas en un lienzo de ancho fijo */
function proyeccion(features, ancho, margen) {
  const pts = features.flatMap((f) => anillos(f.geometry).flat()).map(([lon, lat]) => [lon * K, -lat]);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const s = (ancho - 2 * margen) / (x1 - x0);
  const alto = Math.round((y1 - y0) * s + 2 * margen);
  return { ancho, alto, p: ([lon, lat]) => [(lon * K - x0) * s + margen, (-lat - y0) * s + margen] };
}
const trazo = (f, pr) => anillos(f.geometry).map((r) => "M" + r.map((c) => pr.p(c).map((n) => n.toFixed(1)).join(",")).join("L") + "Z").join("");

/** Centro del anillo más grande (para colocar el nombre) */
function centro(f, pr) {
  let mejor;
  for (const r of anillos(f.geometry)) {
    const q = r.map(pr.p);
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < q.length - 1; i++) {
      const c = q[i][0] * q[i + 1][1] - q[i + 1][0] * q[i][1];
      a += c; cx += (q[i][0] + q[i + 1][0]) * c; cy += (q[i][1] + q[i + 1][1]) * c;
    }
    if (!mejor || Math.abs(a) > mejor.area) mejor = { area: Math.abs(a), x: cx / (3 * a), y: cy / (3 * a) };
  }
  return [Math.round(mejor.x), Math.round(mejor.y)];
}

const poniente = leer("poniente.geojson");
const provincia = leer("provincia-almeria.geojson")[0];
// La provincia incluye la isla de Alborán, muy lejos mar adentro: se dibuja solo la parte peninsular
if (provincia.geometry.type === "MultiPolygon") {
  const mayor = provincia.geometry.coordinates.reduce((x, y) => (y[0].length > x[0].length ? y : x));
  provincia.geometry = { type: "Polygon", coordinates: mayor };
}

function mapa(encuadre, ancho, margen) {
  const pr = proyeccion(encuadre, ancho, margen);
  return {
    ancho: pr.ancho,
    alto: pr.alto,
    provincia: trazo(provincia, pr),
    municipios: poniente.map((f) => ({ nombre: f.properties.nombre, d: trazo(f, pr), centro: centro(f, pr) })),
  };
}

const datos = { poniente: mapa(poniente, 1000, 40), provincia: mapa([provincia], 1000, 30) };
fs.writeFileSync(
  path.join(__dirname, "../../src/content/mapa-datos.js"),
  "// Generado con marca/mapa/generar-mapa.cjs. No editar a mano.\n// Contornos: © colaboradores de OpenStreetMap (licencia ODbL).\nexport const mapas = " +
    JSON.stringify(datos) + ";\n"
);
for (const [k, m] of Object.entries(datos)) console.log(k, m.ancho, m.alto, m.municipios.map((x) => x.nombre + " " + x.centro).join(" | "));
