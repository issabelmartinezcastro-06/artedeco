import { ExternalLink } from "lucide-react";
import { mapas } from "@/content/mapa-datos";

/**
 * Mapa propio en SVG con la zona del Poniente de Almería coloreada y delimitada.
 *
 * No carga nada de otros servicios: sin cookies y sin esperas. Los contornos son de
 * OpenStreetMap (hay que mantener la atribución) y se generan con marca/mapa/generar-mapa.cjs.
 */

const MARINO = "#0e1b2c";
const DORADO_CLARO = "#d4bb8a";
const DORADO = "#b8975a";

// Posición de cada nombre en el mapa del Poniente (lienzo de 1000 de ancho). Dos líneas donde no caben.
const ETIQUETAS = {
  "La Mojonera": { x: 708, y: 296, lineas: ["La", "Mojonera"] },
  "Roquetas de Mar": { x: 922, y: 352, lineas: ["Roquetas", "de Mar"] },
  Vícar: { x: 752, y: 228 },
};

export function MapaZona({ vista, consulta, destacado }) {
  const mapa = mapas[vista];
  const esProvincia = vista === "provincia";
  const nombres = mapa.municipios.map((m) => m.nombre);
  const descripcion = esProvincia
    ? "Mapa de la provincia de Almería con la comarca del Poniente destacada"
    : `Mapa del Poniente de Almería con los municipios de ${nombres.join(", ")}`;

  return (
    <figure>
      <div className={esProvincia ? "mx-auto max-w-lg" : undefined}>
        <svg
          viewBox={`0 0 ${mapa.ancho} ${mapa.alto}`}
          role="img"
          aria-label={descripcion}
          className="h-auto w-full border border-border bg-[#dbe6ee]"
        >
          <path d={mapa.provincia} fill="#eceae5" stroke="#9aa0a8" strokeWidth="1.5" />

          {/* Primero un borde grueso y encima los rellenos: solo queda visible el contorno de toda la zona */}
          {mapa.municipios.map((m) => (
            <path key={m.nombre} d={m.d} fill="none" stroke={MARINO} strokeWidth={esProvincia ? 9 : 10} strokeLinejoin="round" />
          ))}
          {mapa.municipios.map((m) => (
            <path
              key={m.nombre}
              d={m.d}
              fill={m.nombre === destacado ? DORADO : DORADO_CLARO}
              stroke="#ffffff"
              strokeWidth={esProvincia ? 1 : 2}
              strokeLinejoin="round"
            />
          ))}

          {esProvincia ? (
            // Rótulo grande para que se lea también en el móvil
            <g fill={MARINO} fontWeight="700" fontSize="40">
              <path d="M262,868 L330,790" stroke={MARINO} strokeWidth="3" />
              <text x="336" y="780">Poniente</text>
            </g>
          ) : (
            // En el móvil no caben los nombres dentro del mapa: se leen en la lista de debajo
            <g className="hidden sm:block" fill={MARINO} fontSize="20" fontWeight="600" textAnchor="middle">
              {mapa.municipios.map((m) => {
                const { x = m.centro[0], y = m.centro[1], lineas = [m.nombre] } = ETIQUETAS[m.nombre] ?? {};
                return (
                  <text key={m.nombre} x={x} y={y} fontWeight={m.nombre === destacado ? 800 : 600}>
                    {lineas.map((linea, i) => (
                      <tspan key={linea} x={x} dy={i === 0 ? 0 : 22}>
                        {linea}
                      </tspan>
                    ))}
                  </text>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      <figcaption className="mt-4">
        <p className="text-sm leading-relaxed text-marino-900">
          <span
            className="mr-2 inline-block size-3 border border-marino-900 align-baseline"
            style={{ backgroundColor: DORADO_CLARO }}
            aria-hidden="true"
          />
          <strong>Poniente de Almería:</strong> {nombres.join(", ")}.
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-pizarra">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}`}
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
        </div>
      </figcaption>
    </figure>
  );
}
