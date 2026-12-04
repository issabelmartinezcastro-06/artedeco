/**
 * Genera el favicon, los iconos y los archivos del logo para imprimir y redes.
 * Uso: node marca/generar-marca.cjs
 * Los trazos del nombre son los mismos que en src/components/marca/Logotipo.jsx.
 */
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const RAIZ = path.join(__dirname, "..");
const SALIDA = path.join(__dirname, "exportados");
const M = "#0e1b2c", D = "#b8975a", W = "#ffffff";

const LETRAS = {
  A: [84, "M0.5,110 L42,6 L83.5,110 M20,68 H64"], R: [62, "M5,100 V5 H34 A23.5,23.5 0 0 1 34,52 H5 M31,52 L61,107"],
  T: [66, "M0,5 H66 M33,5 V100"], E: [52, "M52,5 H5 V95 H52 M5,50 H44"], D: [76, "M5,5 H26 A45,45 0 0 1 26,95 H5 Z"],
  C: [88, "M84.5,21 A45,45 0 1 0 84.5,79"], O: [100, "M50,5 A45,45 0 1 1 49.9,5 Z"],
  P: [58, "M5,100 V5 H30 A25,25 0 0 1 30,55 H5"], I: [10, "M5,0 V100"], N: [78, "M5,110 V5 L73,95 V-10"],
  U: [74, "M5,0 V63 A32,32 0 0 0 69,63 V0"], Y: [76, "M3,-6 L38,52 L73,-6 M38,52 V100"],
};
const ACENTO = "M44,-12 L66,-38 H84 L56,-12 Z";

/** Texto dibujado. "Ó" lleva tilde. Devuelve { svg, ancho } */
function texto(cadena, color, colorTilde, { hueco = 30, espacio = 70, grosor = 10 } = {}) {
  let x = 0, svg = "";
  for (const ch of cadena) {
    if (ch === " ") { x += espacio; continue; }
    const base = ch === "Ó" ? "O" : ch;
    const [w, d] = LETRAS[base];
    svg += `<g transform="translate(${x} 0)"><svg x="-6" y="0" width="${w + 12}" height="100" viewBox="-6 0 ${w + 12} 100"><path d="${d}" fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linejoin="${base === "A" || base === "N" ? "bevel" : "miter"}"/></svg>${ch === "Ó" ? `<path d="${ACENTO}" fill="${colorTilde}"/>` : ""}</g>`;
    x += w + hueco;
  }
  return { svg, ancho: x - hueco };
}

/** Carta de colores. fondo = color de las separaciones */
function carta(oscuro, fondo) {
  const tiras = oscuro ? [W, "#c9cdd3", "#9aa0a8", "#e6dcc6", D] : [M, "#39485c", "#9aa0a8", "#d8c7a3", D];
  return tiras.map((c, i) => `<rect x="19" y="6" width="46" height="175" rx="9" fill="${c}" stroke="${fondo}" stroke-width="5" transform="rotate(${i * 22.5} 42 158)"/>`).join("") + `<circle cx="42" cy="158" r="9" fill="${fondo}"/>`;
}

const doc = (vb, w, h, cuerpo, fondo) => {
  const [x, y, vw, vh] = vb;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb.join(" ")}">${fondo ? `<rect x="${x}" y="${y}" width="${vw}" height="${vh}" fill="${fondo}"/>` : ""}${cuerpo}</svg>`;
};

function composicion(tipo, oscuro) {
  const fondo = oscuro ? M : W, color = oscuro ? W : M;
  const nombre = texto("ARTEDECCO", color, D);
  if (tipo === "icono") return { vb: [-14, -27, 240, 240], cuerpo: carta(oscuro, fondo) };
  if (tipo === "horizontal") return { vb: [-6, -20, 972, 228], cuerpo: carta(oscuro, fondo) + `<g transform="translate(232 62) scale(0.8)">${nombre.svg}</g>` };
  const desc = texto("PINTURA Y DECORACIÓN", color, color, { hueco: 52, espacio: 60, grosor: 11 });
  const anchoNombre = nombre.ancho * 0.8;
  const escalaDesc = anchoNombre / desc.ancho;
  if (tipo === "horizontal-descripcion") return { vb: [-6, -20, 972, 228], cuerpo: carta(oscuro, fondo) + `<g transform="translate(232 40) scale(0.8)">${nombre.svg}</g><g transform="translate(232 150) scale(${escalaDesc})">${desc.svg}</g>` };
  // vertical (tarjeta): icono arriba, nombre y descripción debajo
  return { vb: [-50, -40, anchoNombre + 100, 450], cuerpo: `<g transform="translate(${anchoNombre / 2 - 106.5} 0)">${carta(oscuro, fondo)}</g><g transform="translate(0 250) scale(0.8)">${nombre.svg}</g><g transform="translate(0 362) scale(${escalaDesc})">${desc.svg}</g>` };
}

/** favicon.ico con un PNG de 48 px dentro */
function ico(png, lado) {
  const cab = Buffer.alloc(22);
  cab.writeUInt16LE(1, 2); cab.writeUInt16LE(1, 4);
  cab.writeUInt8(lado, 6); cab.writeUInt8(lado, 7);
  cab.writeUInt16LE(1, 10); cab.writeUInt16LE(32, 12);
  cab.writeUInt32LE(png.length, 14); cab.writeUInt32LE(22, 18);
  return Buffer.concat([cab, png]);
}

const png = (svg) => sharp(Buffer.from(svg)).ensureAlpha().png();

(async () => {
  fs.mkdirSync(SALIDA, { recursive: true });
  fs.mkdirSync(path.join(RAIZ, "public"), { recursive: true });

  // Archivos para imprimir y redes. Claro = para fondo blanco (transparente). Oscuro = con fondo azul.
  for (const tipo of ["horizontal", "horizontal-descripcion", "vertical", "icono"]) {
    for (const oscuro of [false, true]) {
      const { vb, cuerpo } = composicion(tipo, oscuro);
      const ancho = tipo === "icono" ? 2000 : tipo === "vertical" ? 2000 : 3000;
      const svg = doc(vb, ancho, Math.round((ancho * vb[3]) / vb[2]), cuerpo, oscuro ? M : null);
      const base = path.join(SALIDA, `artedeco-${tipo}-${oscuro ? "fondo-azul" : "fondo-blanco"}`);
      fs.writeFileSync(base + ".svg", svg);
      await png(svg).toFile(base + ".png");
    }
  }

  // Iconos de la web
  const { vb, cuerpo } = composicion("icono", true);
  const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(" ")}"><rect x="-14" y="-27" width="240" height="240" rx="42" fill="${M}"/>${cuerpo}</svg>`;
  fs.writeFileSync(path.join(RAIZ, "src/app/icon.svg"), fav + "\n");
  const grande = fav.replace("<svg ", '<svg width="480" height="480" ');
  fs.writeFileSync(path.join(RAIZ, "src/app/favicon.ico"), ico(await png(grande).resize(48, 48).toBuffer(), 48));
  // iOS redondea las esquinas por su cuenta: fondo cuadrado completo
  await png(doc(vb, 480, 480, cuerpo, M)).resize(180, 180).toFile(path.join(RAIZ, "src/app/apple-icon.png"));
  // Imagen que se ve al compartir la web (WhatsApp, Facebook…): 1200×630
  const vertical = composicion("vertical", true);
  const [vx, vy, vw, vh] = vertical.vb;
  const alto = vh * 1.2, ancho = (alto * 1200) / 630;
  await png(doc([vx - (ancho - vw) / 2, vy - (alto - vh) / 2, ancho, alto], 1200, 630, vertical.cuerpo, M))
    .toFile(path.join(RAIZ, "src/app/opengraph-image.png"));
  fs.writeFileSync(path.join(RAIZ, "src/app/opengraph-image.alt.txt"), "Artedecco, pintura y decoración");
  // Logo para los datos estructurados de Google (sobre blanco)
  const claro = composicion("icono", false);
  await png(doc(claro.vb, 600, 600, claro.cuerpo, W)).toFile(path.join(RAIZ, "public/logo-artedeco.png"));
})();
