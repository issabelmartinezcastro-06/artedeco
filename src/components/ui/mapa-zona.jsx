"use client";

import * as React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { medir } from "@/components/legal/Analiticas";
import { mapa } from "@/content/mapa-datos";
import { colocarRotulos } from "@/lib/rotulos";

/**
 * Mapa interactivo de la provincia de Almería en tres pasos:
 *  1. La provincia, dividida en dos zonas: Poniente y Almería.
 *  2. Al pulsar una zona se acerca y aparecen sus municipios.
 *  3. Al pulsar un municipio se ve en grande, con el mapa difuminado detrás.
 * Un toque fuera de las regiones (en el mapa o en la web) devuelve al mapa completo; la flecha retrocede un paso.
 *
 * Con las cookies aceptadas, Analytics registra "mapa_zona" y "mapa_municipio".
 * Todo es SVG propio. Los contornos se generan con marca/mapa/generar-mapa.cjs.
 */

const { zonas: ZONAS, municipios: MUNICIPIOS } = mapa;
const BASE = "El Ejido";
const NOMBRES_PONIENTE = MUNICIPIOS.filter((m) => m.zona === "poniente").map((m) => m.nombre).join(", ");
const CAJA_TOTAL = ZONAS.reduce(
  (c, { caja }) => [Math.min(c[0], caja[0]), Math.min(c[1], caja[1]), Math.max(c[2], caja[2]), Math.max(c[3], caja[3])],
  [Infinity, Infinity, -Infinity, -Infinity],
);

// Cada zona tiene su color de la marca (Poniente dorado, Almería marino) y cinco tonos para sus municipios
const ESTILO = {
  poniente: {
    relleno: "#b8975a",
    borde: "#86693a",
    opacidad: 0.55,
    tonos: ["#7a5c2e", "#b8975a", "#dcc493", "#98794a", "#c9aa6f"],
  },
  almeria: {
    relleno: "#3d5a80",
    borde: "#0e1b2c",
    opacidad: 0.14,
    tonos: ["#16263b", "#3d5a80", "#8aa0bf", "#54709a", "#a9bad3"],
  },
};
// Dónde va el nombre de cada zona en el primer paso (coordenadas del mapa)
const ROTULOS = { poniente: [215, 915], almeria: [590, 500] };
// Con 93 municipios, la zona de Almería necesita este ancho mínimo para que quepan todos los nombres.
// En pantallas más estrechas el mapa se desliza.
const ANCHO_MINIMO_ALMERIA = 880;

/** Escala y posición para meter una caja del mapa dentro de otra caja del dibujo */
function encajar([x0, y0, x1, y1], [X0, Y0, X1, Y1]) {
  const s = Math.min((X1 - X0) / (x1 - x0), (Y1 - Y0) / (y1 - y0));
  const tx = (X0 + X1) / 2 - ((x0 + x1) / 2) * s;
  const ty = (Y0 + Y1) / 2 - ((y0 + y1) / 2) * s;
  return { s, tx, ty, punto: ([x, y]) => [x * s + tx, y * s + ty] };
}

function useAncho() {
  const ref = React.useRef(null);
  const [ancho, setAncho] = React.useState(0);
  React.useEffect(() => {
    if (!ref.current || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entrada]) => setAncho(entrada.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, ancho];
}

const animacion = "transition-[transform,opacity,filter,fill-opacity,stroke-width,font-size] duration-300 ease-[cubic-bezier(.22,.8,.24,1)] motion-reduce:transition-none";
const aparecer = "animate-in fade-in duration-700 motion-reduce:animate-none";

/** La región señalada se eleva, crece y proyecta sombra */
const elevar = (subido, reposo = 1, crecida = 1.04) => ({
  transform: subido ? `translateY(-2px) scale(${crecida})` : `translateY(0) scale(${reposo})`,
  transformBox: "fill-box",
  transformOrigin: "center",
  filter: subido ? "drop-shadow(0 6px 8px rgb(14 27 44 / 0.35))" : "none",
});

/** Convierte una forma del mapa en un botón (ratón, dedo y teclado) */
const comoBoton = (etiqueta, alPulsar, alSenalar) => ({
  role: "button",
  tabIndex: 0,
  "aria-label": etiqueta,
  "data-mapa-accion": true,
  onClick: alPulsar,
  onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      alPulsar();
    }
  },
  onMouseEnter: () => alSenalar(true),
  onMouseLeave: () => alSenalar(false),
  onFocus: () => alSenalar(true),
  onBlur: () => alSenalar(false),
});

export function MapaZona() {
  const [zona, setZona] = React.useState(null);
  const [municipio, setMunicipio] = React.useState(null);
  const [encima, setEncima] = React.useState(null);
  const [detalle, setDetalle] = React.useState(null);
  const [ref, anchoCaja] = useAncho();
  const id = React.useId();

  const desplazable = React.useRef(null);

  const estrecho = anchoCaja > 0 && anchoCaja < 560;
  const anchoVisible = anchoCaja || 894;
  const anchoDibujo = zona === "almeria" ? Math.max(anchoVisible, ANCHO_MINIMO_ALMERIA) : anchoVisible;
  const seDesliza = anchoDibujo > anchoVisible;
  const ancho = 1000;
  const altos = { almeria: seDesliza ? 1000 : 940, poniente: estrecho ? 850 : 700 };
  const alto = altos[zona] ?? (estrecho ? 1150 : 700);
  const pxPorUnidad = anchoDibujo / ancho;
  const px = 1 / pxPorUnidad; // un píxel de pantalla, en unidades del dibujo

  const datosZona = ZONAS.find((z) => z.id === zona);
  // Arriba se reserva sitio para la flecha y abajo para el aviso
  const hueco = [24, 60 * px, ancho - 24, alto - 40 * px];
  const vista = encajar(datosZona ? datosZona.caja : CAJA_TOTAL, datosZona ? hueco : [20, 20, ancho - 20, alto - 40 * px]);
  const delaZona = datosZona ? MUNICIPIOS.filter((m) => m.zona === zona) : [];
  const rotulos = React.useMemo(() => rotulosDe(zona, anchoDibujo, alto), [zona, anchoDibujo, alto]);
  const tamanoLetra = tamanoDe(zona, anchoDibujo);
  const ampliado = MUNICIPIOS.find((m) => m.nombre === municipio);

  // Al abrir una zona que se desliza, se empieza por el centro
  React.useEffect(() => {
    const caja = desplazable.current;
    if (caja) caja.scrollTo({ left: (caja.scrollWidth - caja.clientWidth) / 2, top: 0 });
  }, [zona, anchoDibujo]);

  const mapaCompleto = () => {
    setZona(null);
    setMunicipio(null);
    setEncima(null);
  };
  const retroceder = () => {
    if (!municipio) return mapaCompleto();
    setMunicipio(null);
    setEncima(null);
  };
  const abrirZona = (z) => {
    setZona(z.id);
    setEncima(null);
    medir("mapa_zona", { zona: z.nombre });
  };
  const abrirMunicipio = (m) => {
    setMunicipio(m.nombre);
    setEncima(null);
    medir("mapa_municipio", { municipio: m.nombre, zona: ZONAS.find((z) => z.id === m.zona).nombre });
  };
  const senalar = (clave) => (si) => setEncima(si ? clave : null);

  // Un toque en cualquier punto del mapa o de la web (que no sea una región ni la flecha) vuelve al mapa completo
  React.useEffect(() => {
    if (!zona) return;
    const volver = () => {
      setZona(null);
      setMunicipio(null);
      setEncima(null);
    };
    const alPulsar = (e) => {
      if (!e.target.closest?.("[data-mapa-accion]")) volver();
    };
    const alTeclear = (e) => {
      if (e.key === "Escape") volver();
    };
    document.addEventListener("click", alPulsar);
    document.addEventListener("keydown", alTeclear);
    return () => {
      document.removeEventListener("click", alPulsar);
      document.removeEventListener("keydown", alTeclear);
    };
  }, [zona]);

  // El contorno detallado de los municipios solo se descarga al entrar en una zona
  React.useEffect(() => {
    if (zona && !detalle) import("@/content/mapa-detalle").then((modulo) => setDetalle(modulo.detalle));
  }, [zona, detalle]);

  const aviso = municipio
    ? "Toca en cualquier sitio para volver al mapa"
    : zona
      ? seDesliza
        ? "Desliza para ver todo y elige un municipio"
        : "Elige un municipio"
      : "Elige una zona";

  return (
    <figure className="mx-auto max-w-4xl">
      <div ref={ref} className="relative overflow-hidden rounded-2xl border border-border bg-white">
        <div
          inert={Boolean(municipio)}
          className={`transition-[filter,opacity,scale] duration-500 motion-reduce:transition-none ${
            municipio ? "scale-105 opacity-35 blur-[6px]" : ""
          }`}
        >
          <div ref={desplazable} className={seDesliza ? "max-h-[75svh] overflow-auto overscroll-x-contain" : undefined}>
          <svg
            style={seDesliza ? { width: anchoDibujo, maxWidth: "none" } : undefined}
            viewBox={`0 0 ${ancho} ${alto}`}
            role="group"
            aria-label={
              datosZona
                ? `Mapa de los municipios de la zona ${datosZona.nombre}`
                : "Mapa de la provincia de Almería dividido en dos zonas: Poniente y Almería"
            }
            className="block h-auto w-full select-none"
          >
            <defs>
              <filter id={`${id}-difuminado`} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>

            <g
              className="transition-transform duration-700 ease-[cubic-bezier(.22,.8,.24,1)] motion-reduce:transition-none"
              style={{ transform: `translate(${vista.tx}px, ${vista.ty}px) scale(${vista.s})`, transformOrigin: "0 0" }}
            >
              {/* Las dos zonas. Poniente va la última para que su borde quede por encima */}
              {[...ZONAS].reverse().map((z) => {
                const estilo = ESTILO[z.id];
                const subida = !zona && encima === z.id;
                return (
                  <g
                    key={z.id}
                    className={`${animacion} ${zona ? "" : "cursor-pointer outline-none"}`}
                    style={{ ...elevar(subida, 1, 1.025), opacity: !zona ? 1 : zona === z.id ? 0 : 0.35 }}
                    pointerEvents={zona ? "none" : undefined}
                    aria-hidden={zona ? true : undefined}
                    {...(zona ? {} : comoBoton(`Zona ${z.nombre}: ver sus municipios`, () => abrirZona(z), senalar(z.id)))}
                    // Fijo: el toque que abre la zona no debe contar como "tocar fuera" (con la zona abierta no recibe clics)
                    data-mapa-accion
                  >
                    {/* Color difuminado por detrás */}
                    <path d={z.d} fill={estilo.relleno} opacity={subida ? 0.55 : 0.28} filter={`url(#${id}-difuminado)`} />
                    {/* Separación en blanco entre las dos zonas */}
                    <path d={z.d} fill="#fff" stroke="#fff" strokeWidth={9} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    <path
                      d={z.d}
                      className={animacion}
                      fill={estilo.relleno}
                      fillOpacity={subida ? estilo.opacidad + 0.22 : estilo.opacidad}
                      stroke={estilo.borde}
                      strokeWidth={subida ? 3.5 : 2.5}
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                );
              })}

              {/* Municipios de la zona elegida: halo difuminado y encima cada uno */}
              {datosZona && (
                <g key={zona} className={aparecer}>
                  <g pointerEvents="none" filter={`url(#${id}-difuminado)`} opacity={0.3}>
                    {delaZona.map((m) => (
                      <path key={m.nombre} d={m.d} fill={ESTILO[zona].tonos[m.tono]} />
                    ))}
                  </g>
                  {delaZona.map((m) => {
                    const color = ESTILO[zona].tonos[m.tono];
                    const subido = encima === m.nombre;
                    return (
                      <path
                        key={m.nombre}
                        d={m.d}
                        vectorEffect="non-scaling-stroke"
                        strokeWidth={subido ? 2.5 : 1.25}
                        strokeLinejoin="round"
                        className={`cursor-pointer outline-none ${animacion}`}
                        // Un poco encogidos para que se vea el blanco entre ellos; al señalarlos, crecen
                        style={{ ...elevar(subido, 0.965, 1.06), fill: color, stroke: color, fillOpacity: subido ? 0.85 : 0.48 }}
                        {...comoBoton(`Ver ${m.nombre} en grande`, () => abrirMunicipio(m), senalar(m.nombre))}
                      />
                    );
                  })}
                </g>
              )}
            </g>

            {/* Rótulos: se dibujan fuera del zoom para que el texto tenga siempre el mismo tamaño */}
            <g pointerEvents="none" textAnchor="middle" strokeLinejoin="round" paintOrder="stroke" className="fill-marino-900 stroke-white">
              {!zona &&
                ZONAS.map((z) => {
                  const [x, y] = vista.punto(ROTULOS[z.id]);
                  // El nombre se ajusta al ancho de su zona para que no se salga de ella
                  const anchoZona = (z.caja[2] - z.caja[0]) * vista.s * pxPorUnidad;
                  const letra = Math.min(30, anchoZona * 0.18) * (encima === z.id ? 1.1 : 1);
                  return (
                    <text
                      key={z.id}
                      x={x}
                      y={y}
                      dominantBaseline="middle"
                      fontSize={letra * px}
                      strokeWidth={4 * px}
                      className={`font-heading ${animacion} ${aparecer}`}
                    >
                      {z.nombre}
                    </text>
                  );
                })}
              {zona && (
                <g key={zona} className={aparecer}>
                  {/* Línea fina hasta su municipio cuando el nombre ha tenido que apartarse */}
                  {rotulos
                    .filter((r) => r.apartado > 12)
                    .map((r) => (
                      <g key={r.nombre}>
                        <path
                          d={`M${r.origen[0] * px},${r.origen[1] * px}L${r.x * px},${r.y * px}`}
                          className="stroke-marino-900"
                          strokeWidth={0.8 * px}
                        />
                        <circle cx={r.origen[0] * px} cy={r.origen[1] * px} r={2 * px} className="fill-marino-900" strokeWidth={px} />
                      </g>
                    ))}
                  {[...rotulos]
                    // El señalado se pinta el último para que quede por encima
                    .sort((a, b) => Number(a.nombre === encima) - Number(b.nombre === encima))
                    .map((r) => {
                      const senalado = r.nombre === encima;
                      const letra = tamanoLetra * (senalado ? 1.25 : 1);
                      const arriba = r.y - ((r.lineas.length - 1) * letra * 1.1) / 2;
                      return (
                        <text
                          key={r.nombre}
                          dominantBaseline="middle"
                          fontSize={letra * px}
                          fontWeight={senalado || r.nombre === BASE ? 800 : 700}
                          strokeWidth={(senalado ? 4 : 2.5) * px}
                        >
                          {r.lineas.map((linea, i) => (
                            <tspan key={linea} x={r.x * px} y={(arriba + i * letra * 1.1) * px}>
                              {linea}
                            </tspan>
                          ))}
                        </text>
                      );
                    })}
                </g>
              )}
            </g>
          </svg>
          </div>
        </div>

        {/* Municipio en grande, sobre el mapa difuminado */}
        {ampliado && (
          <div key={ampliado.nombre} className="absolute inset-0 flex cursor-zoom-out flex-col items-center px-4 pt-14 pb-12">
            <svg
              viewBox={cajaConAire(ampliado.caja)}
              role="img"
              aria-label={`Contorno del municipio de ${ampliado.nombre}`}
              className="min-h-0 w-full flex-1 overflow-visible drop-shadow-xl animate-in fade-in zoom-in-50 duration-500 motion-reduce:animate-none"
            >
              <path d={detalle?.[ampliado.nombre] ?? ampliado.d} fill="#fff" />
              <path
                d={detalle?.[ampliado.nombre] ?? ampliado.d}
                fill={ESTILO[ampliado.zona].tonos[ampliado.tono]}
                fillOpacity={0.55}
                stroke={ESTILO[ampliado.zona].borde}
                strokeWidth={2.5}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <p className="mt-2 text-center font-heading text-3xl leading-tight text-marino-900 sm:text-5xl">{ampliado.nombre}</p>
            <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-dorado-oscuro uppercase">
              Zona {ZONAS.find((z) => z.id === ampliado.zona).nombre}
            </p>
          </div>
        )}

        {zona && (
          <button
            type="button"
            data-mapa-accion
            onClick={retroceder}
            aria-label={municipio ? `Volver a la zona ${datosZona.nombre}` : "Volver al mapa completo"}
            className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-marino-900 text-white shadow-lg transition-transform hover:-translate-x-0.5 animate-in fade-in slide-in-from-left-2"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
        )}

        {/* Nombre de la zona abierta, o del municipio señalado (también si su rótulo no cabe en el mapa) */}
        {zona && !municipio && (
          <p className="pointer-events-none absolute top-3 right-4 font-heading text-2xl leading-10 text-marino-900">
            {encima ?? `Zona ${datosZona.nombre}`}
          </p>
        )}

        <p
          aria-live="polite"
          className="pointer-events-none absolute right-3 bottom-3 max-w-[85%] rounded-full border border-border bg-white/90 px-3 py-1 text-xs font-medium text-marino-900 shadow-sm"
        >
          {aviso}
        </p>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-pizarra">
        {/* Sin lista a la vista, pero los nombres siguen disponibles para lectores de pantalla */}
        <span className="sr-only">Municipios del Poniente de Almería: {NOMBRES_PONIENTE}.</span>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Provincia de Almería")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-marino-900 underline underline-offset-4"
        >
          Abrir en Google Maps
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
        <span>
          Contornos:{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
            © colaboradores de OpenStreetMap
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

/** viewBox ajustado a un municipio, con un pequeño margen */
function cajaConAire([x0, y0, x1, y1]) {
  const aire = Math.max(x1 - x0, y1 - y0) * 0.08;
  return `${x0 - aire} ${y0 - aire} ${x1 - x0 + 2 * aire} ${y1 - y0 + 2 * aire}`;
}

const tamanoDe = (zona, anchoPx) => (zona === "almeria" ? (anchoPx >= 940 ? 10 : 10.5) : anchoPx < 560 ? 11 : 12.5);

/** Todos los nombres de la zona, colocados en píxeles de pantalla sin pisarse */
function rotulosDe(zona, anchoPx, alto) {
  const datos = ZONAS.find((z) => z.id === zona);
  if (!datos) return [];
  const k = anchoPx / 1000;
  const vista = encajar(datos.caja, [24, 60 / k, 976, alto - 40 / k]);
  const puntos = MUNICIPIOS.filter((m) => m.zona === zona).map((m) => {
    const [x, y] = vista.punto(m.centro);
    const superficie = (m.caja[2] - m.caja[0]) * (m.caja[3] - m.caja[1]);
    // La base va primero; después los pequeños, que tienen menos margen para moverse
    return { nombre: m.nombre, x: x * k, y: y * k, prioridad: m.nombre === BASE ? Infinity : -superficie };
  });
  return colocarRotulos(puntos, { tamano: tamanoDe(zona, anchoPx), limites: [3, 52, anchoPx - 3, alto * k - 34] });
}
