/**
 * Convierte los contornos de los municipios (OpenStreetMap, licencia ODbL) en los trazos SVG del mapa.
 * Uso: node marca/mapa/generar-mapa.cjs  →  escribe src/content/mapa-datos.js y mapa-detalle.js
 */
const fs = require("fs");
const path = require("path");

// Municipios de la zona del Poniente. El resto de la provincia forma la zona de Almería.
const PONIENTE = [
  "Adra", "Balanegra", "Berja", "Dalías", "El Ejido", "Enix", "Felix", "La Mojonera", "Roquetas de Mar", "Vícar",
];
const ZONAS = [
  { id: "poniente", nombre: "Poniente" },
  { id: "almeria", nombre: "Almería" },
];
const TONOS = 5; // número de tonos por zona que usa el componente

const ANCHO = 1000; // tamaño de referencia de las coordenadas
const ALTO = 1000;

const K = Math.cos((37 * Math.PI) / 180); // corrige la deformación a la latitud de Almería
const plano = ([lon, lat]) => [lon * K, -lat];
const redondear = (n) => Math.round(n * 100) / 100;
const distancia = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Caja [x0, y0, x1, y1] que envuelve una lista de puntos */
function envolver(pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

const origen = JSON.parse(fs.readFileSync(path.join(__dirname, "municipios-almeria.geojson"), "utf-8")).features;
const municipios = origen.map((f) => {
  const g = f.geometry;
  const anillos = (g.type === "Polygon" ? [g.coordinates] : g.coordinates)
    .map((p) => p[0])
    // La isla de Alborán (municipio de Almería) está muy lejos mar adentro: no se dibuja
    .filter((r) => r[0][1] > 36.3);
  return { nombre: f.properties.nombre, zona: PONIENTE.includes(f.properties.nombre) ? "poniente" : "almeria", anillos };
});
const faltan = PONIENTE.filter((n) => !municipios.some((m) => m.nombre === n));
if (faltan.length) throw new Error("No encontrados: " + faltan.join(", "));

const [x0, y0, x1, y1] = envolver(municipios.flatMap((m) => m.anillos.flat()).map(plano));
const escala = Math.min(ANCHO / (x1 - x0), ALTO / (y1 - y0));
const proyectar = (c) => {
  const [x, y] = plano(c);
  return [(x - x0) * escala, (y - y0) * escala];
};

/* Tramos: los municipios vecinos comparten exactamente los mismos puntos del límite */
const claveTramo = (a, b) => [a.join(","), b.join(",")].sort().join("|");
const tramosDe = (m) => m.anillos.flatMap((r) => r.slice(1).map((b, i) => [r[i], b]));

/** Contorno exterior de un grupo de municipios: se quitan los límites interiores y se cosen los demás */
function contorno(grupo) {
  const cuenta = new Map();
  for (const [a, b] of grupo.flatMap(tramosDe)) {
    const k = claveTramo(a, b);
    const previo = cuenta.get(k);
    if (previo) previo.veces++;
    else cuenta.set(k, { a, b, veces: 1 });
  }
  const sueltos = [...cuenta.values()].filter((t) => t.veces === 1);
  const porPunto = new Map();
  for (const t of sueltos)
    for (const p of [t.a, t.b]) {
      const k = p.join(",");
      if (!porPunto.has(k)) porPunto.set(k, []);
      porPunto.get(k).push(t);
    }
  const usados = new Set();
  const anillos = [];
  for (const inicial of sueltos) {
    if (usados.has(inicial)) continue;
    usados.add(inicial);
    const r = [inicial.a, inicial.b];
    for (;;) {
      const fin = r[r.length - 1].join(",");
      const sig = porPunto.get(fin).find((t) => !usados.has(t));
      if (!sig) break;
      usados.add(sig);
      r.push(sig.a.join(",") === fin ? sig.b : sig.a);
    }
    anillos.push(r);
  }
  return anillos;
}

const superficie = (r) => {
  const [a, b, c, d] = envolver(r);
  return (c - a) * (d - b);
};

/** Quita los dientes pequeños del contorno (algoritmo de Douglas-Peucker) */
function simplificar(pts, margen) {
  if (pts.length < 3) return pts;
  const a = pts[0], b = pts[pts.length - 1];
  const largo = distancia(a, b);
  let lejano = 0, maximo = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = largo
      ? Math.abs((b[0] - a[0]) * (a[1] - pts[i][1]) - (a[0] - pts[i][0]) * (b[1] - a[1])) / largo
      : distancia(a, pts[i]);
    if (d > maximo) { maximo = d; lejano = i; }
  }
  if (maximo <= margen) return [a, b];
  return [...simplificar(pts.slice(0, lejano + 1), margen).slice(0, -1), ...simplificar(pts.slice(lejano), margen)];
}

/** Trazo cerrado con todas las esquinas redondeadas */
function redondeado(pts, radio, decimales) {
  const hacia = (v, o) => {
    const largo = distancia(v, o);
    const t = Math.min(radio, largo / 2) / (largo || 1);
    return [v[0] + (o[0] - v[0]) * t, v[1] + (o[1] - v[1]) * t];
  };
  const txt = (p) => p.map((n) => Number(n.toFixed(decimales))).join(",");
  return (
    pts
      .map((v, i) => {
        const antes = hacia(v, pts[(i - 1 + pts.length) % pts.length]);
        const despues = hacia(v, pts[(i + 1) % pts.length]);
        return `${i ? "L" : "M"}${txt(antes)}Q${txt(v)} ${txt(despues)}`;
      })
      .join("") + "Z"
  );
}

const trazo = (anillos, margen, radio, decimales = 1) =>
  anillos
    // El último punto repite el primero: se simplifica con él y después se quita
    .map((r) => simplificar(r.map(proyectar), margen).slice(0, -1))
    .filter((r) => r.length > 2)
    .map((r) => redondeado(r, radio, decimales))
    .join("");

const caja = (anillos) => envolver(anillos.flat().map(proyectar)).map(redondear);

/** Centro del anillo más grande (para colocar el nombre) y su superficie */
function centro(anillos) {
  let mejor;
  for (const r of anillos) {
    const q = r.map(proyectar);
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < q.length - 1; i++) {
      const c = q[i][0] * q[i + 1][1] - q[i + 1][0] * q[i][1];
      a += c; cx += (q[i][0] + q[i + 1][0]) * c; cy += (q[i][1] + q[i + 1][1]) * c;
    }
    if (!mejor || Math.abs(a) > mejor.area) mejor = { area: Math.abs(a), punto: [cx / (3 * a), cy / (3 * a)] };
  }
  return mejor.punto.map(redondear);
}

/* Reparto de tonos: cada municipio recibe uno distinto al de sus vecinos de la misma zona */
const tramos = new Map(municipios.map((m) => [m.nombre, new Set(tramosDe(m).map(([a, b]) => claveTramo(a, b)))]));
const vecinos = (m) =>
  municipios.filter(
    (o) => o !== m && o.zona === m.zona && [...tramos.get(o.nombre)].some((k) => tramos.get(m.nombre).has(k)),
  );
const tono = new Map();
const usos = new Map();
for (const m of [...municipios].sort((a, b) => vecinos(b).length - vecinos(a).length)) {
  const ocupados = new Set(vecinos(m).map((v) => tono.get(v.nombre)));
  const libres = [...Array(TONOS).keys()].filter((i) => !ocupados.has(i));
  const opciones = libres.length ? libres : [...Array(TONOS).keys()];
  const uso = (i) => usos.get(m.zona + i) ?? 0;
  const elegido = opciones.sort((a, b) => uso(a) - uso(b))[0];
  tono.set(m.nombre, elegido);
  usos.set(m.zona + elegido, uso(elegido) + 1);
}

const mapa = {
  zonas: ZONAS.map((z) => {
    const grupo = municipios.filter((m) => m.zona === z.id);
    // El contorno de la zona es solo su anillo principal: los huecos o retales sueltos se verían como manchas
    const anillos = [contorno(grupo).sort((a, b) => superficie(b) - superficie(a))[0]];
    return { ...z, d: trazo(anillos, 0.9, 3), caja: caja(anillos) };
  }),
  municipios: municipios.map((m) => {
    const c = caja(m.anillos);
    return {
      nombre: m.nombre,
      zona: m.zona,
      tono: tono.get(m.nombre),
      centro: centro(m.anillos),
      caja: c,
      d: trazo(m.anillos, 1, 2.5),
    };
  }),
};

// Versión con más detalle para la vista ampliada de cada municipio.
// Va en un archivo aparte para cargarla solo cuando hace falta.
const detalle = Object.fromEntries(
  municipios.map((m) => {
    const c = caja(m.anillos);
    const lado = Math.max(c[2] - c[0], c[3] - c[1]);
    return [m.nombre, trazo(m.anillos, lado / 250, lado / 90, 2)];
  }),
);

function escribir(archivo, nombre, datos) {
  const destino = path.join(__dirname, "../../src/content", archivo);
  const cabecera = [
    "// Generado con marca/mapa/generar-mapa.cjs. No editar a mano.",
    "// Contornos: © colaboradores de OpenStreetMap (licencia ODbL).",
    `export const ${nombre} = ${JSON.stringify(datos)};`,
    "",
  ];
  fs.writeFileSync(destino, cabecera.join(String.fromCharCode(10)));
  console.log(archivo, fs.statSync(destino).size, "bytes");
}
escribir("mapa-datos.js", "mapa", mapa);
escribir("mapa-detalle.js", "detalle", detalle);
