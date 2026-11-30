import { cn } from "@/lib/utils";

/**
 * Logotipo de Artedecó: carta de colores abierta (propuesta 4C) + nombre.
 *
 * Todo está dibujado en SVG, incluidas las letras: no depende de ninguna tipografía.
 * Los mismos trazos se usan en marca/generar-marca.cjs (favicon y archivos para imprimir).
 */

const DORADO = "#b8975a";
const MARINO = "#0e1b2c";

const COLORES = {
  // Sobre fondo blanco
  oscuro: { texto: MARINO, fondo: "#ffffff", tiras: [MARINO, "#39485c", "#9aa0a8", "#d8c7a3"] },
  // Sobre el pie de página (marino-950)
  claro: { texto: "#ffffff", fondo: "#0a1420", tiras: ["#ffffff", "#c9cdd3", "#9aa0a8", "#e6dcc6"] },
};

// [ancho, trazo] de cada letra, sobre una altura de 100
const LETRAS = {
  A: [84, "M0.5,110 L42,6 L83.5,110 M20,68 H64"],
  R: [62, "M5,100 V5 H34 A23.5,23.5 0 0 1 34,52 H5 M31,52 L61,107"],
  T: [66, "M0,5 H66 M33,5 V100"],
  E: [52, "M52,5 H5 V95 H52 M5,50 H44"],
  D: [76, "M5,5 H26 A45,45 0 0 1 26,95 H5 Z"],
  C: [88, "M84.5,21 A45,45 0 1 0 84.5,79"],
  O: [100, "M50,5 A45,45 0 1 1 49.9,5 Z"],
};

const NOMBRE = ["A", "R", "T", "E", "D", "E", "C", "O"].reduce(
  (lista, letra) => {
    const [ancho, trazo] = LETRAS[letra];
    lista.piezas.push({ letra, ancho, trazo, x: lista.x });
    lista.x += ancho + 30;
    return lista;
  },
  { piezas: [], x: 0 }
).piezas;

function CartaDeColores({ colores }) {
  return (
    <>
      {[...colores.tiras, DORADO].map((color, i) => (
        <rect
          key={color}
          x="19"
          y="6"
          width="46"
          height="175"
          rx="9"
          fill={color}
          stroke={colores.fondo}
          strokeWidth="5"
          transform={`rotate(${i * 22.5} 42 158)`}
        />
      ))}
      <circle cx="42" cy="158" r="9" fill={colores.fondo} />
    </>
  );
}

export function Logotipo({ className, claro = false }) {
  const colores = claro ? COLORES.claro : COLORES.oscuro;

  return (
    // Decorativo para lectores de pantalla: quien lo usa pone el nombre accesible
    <svg viewBox="14 0 866 188" className={cn("h-9 w-auto max-w-full md:h-8 lg:h-10", className)} role="img" aria-label="Artedecó">
      <CartaDeColores colores={colores} />
      <g transform="translate(232 62) scale(0.8)">
        {NOMBRE.map(({ letra, ancho, trazo, x }, i) => (
          <g key={i} transform={`translate(${x} 0)`}>
            <svg x="-6" y="0" width={ancho + 12} height="100" viewBox={`-6 0 ${ancho + 12} 100`}>
              <path
                d={trazo}
                fill="none"
                stroke={colores.texto}
                strokeWidth="10"
                strokeLinejoin={letra === "A" ? "bevel" : "miter"}
              />
            </svg>
            {i === NOMBRE.length - 1 && <path d="M44,-12 L66,-38 H84 L56,-12 Z" fill={DORADO} />}
          </g>
        ))}
      </g>
    </svg>
  );
}
