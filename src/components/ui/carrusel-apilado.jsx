"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Carrusel de tarjetas apiladas en abanico: la central va recta y las de los
 * lados giran, bajan y encogen. Se pasa arrastrando, tocando una tarjeta lateral,
 * con las flechas o con el teclado, y da la vuelta sin fin.
 * Todas las fotos y sus textos están en el HTML desde el principio.
 */

const VISIBLES = 2; // tarjetas a cada lado de la central
const PASO_ARRASTRE = 110; // píxeles arrastrados que equivalen a una tarjeta
const MUELLE = { type: "spring", stiffness: 230, damping: 28, mass: 0.8 };

/** Distancia con signo hasta la tarjeta activa, por el camino más corto */
function distancia(i, activo, total) {
  const mitad = Math.floor(total / 2);
  return ((i - activo + mitad + total) % total) - mitad;
}

/** Con menos de 7 tarjetas se verían saltar de un lado a otro al dar la vuelta */
export function CarruselApilado({ elementos, etiqueta }) {
  const [activo, setActivo] = React.useState(0);
  const arrastrando = React.useRef(false);
  const reducir = useReducedMotion();
  const total = elementos.length;

  const mover = (pasos) => setActivo((a) => (((a + pasos) % total) + total) % total);

  function alPulsarTecla(e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    mover(e.key === "ArrowRight" ? 1 : -1);
  }

  function alSoltar(_, { offset, velocity }) {
    const recorrido = offset.x + velocity.x * 0.15;
    if (Math.abs(recorrido) < 40) return;
    const pasos = Math.min(VISIBLES, Math.max(1, Math.round(Math.abs(recorrido) / PASO_ARRASTRE)));
    mover(recorrido < 0 ? pasos : -pasos);
  }

  const boton =
    "flex size-12 items-center justify-center rounded-full border border-marino-900/20 bg-white text-marino-900 transition-colors hover:bg-marino-900 hover:text-white";

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={etiqueta} onKeyDown={alPulsarTecla}>
      <motion.ul
        // pan-y: en el móvil se puede seguir bajando por la página con el dedo sobre las fotos
        className="relative h-[22rem] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[27rem] lg:h-[31rem]"
        onPointerDown={() => (arrastrando.current = false)}
        onPanStart={() => (arrastrando.current = true)}
        onPanEnd={alSoltar}
      >
        {elementos.map((t, i) => {
          const d = distancia(i, activo, total);
          const lejos = Math.abs(d);
          const oculta = lejos > VISIBLES;
          return (
            <li
              key={t.clave}
              aria-current={d === 0 ? "true" : undefined}
              className="pointer-events-none absolute inset-x-0 top-2 flex justify-center"
              style={{ zIndex: total - lejos }}
            >
              <motion.figure
                className={`relative aspect-[3/4] w-52 overflow-hidden rounded-2xl bg-marino-800 shadow-[0_0_40px_6px_rgb(10_20_32/0.58),0_26px_40px_-14px_rgb(10_20_32/0.55)] sm:w-64 lg:w-[19rem] ${
                  oculta ? "" : "pointer-events-auto"
                }`}
                style={{ transformOrigin: "50% 100%" }}
                initial={false}
                animate={{
                  x: `${d * 56}%`,
                  y: `${lejos * lejos * 2.2}%`,
                  rotate: d * 7.5,
                  scale: 1 - lejos * 0.07,
                  opacity: oculta ? 0 : 1,
                }}
                transition={reducir ? { duration: 0 } : MUELLE}
                onClick={() => {
                  if (!arrastrando.current && d !== 0) mover(d);
                }}
              >
                <Image
                  src={t.imagen}
                  alt={t.alt}
                  fill
                  placeholder="blur"
                  draggable={false}
                  sizes="(min-width: 1024px) 304px, (min-width: 640px) 256px, 208px"
                  className="object-cover"
                />
                {/* Las laterales se oscurecen para dar profundidad */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-marino-950 transition-opacity duration-500"
                  style={{ opacity: lejos * 0.18 }}
                />
                <span className="absolute top-3 right-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white px-3 py-1 text-[0.65rem] font-bold tracking-widest text-marino-900 uppercase">
                  {t.etiqueta}
                </span>
                <figcaption
                  className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-marino-950/85 to-transparent px-4 pt-14 pb-5 text-center font-semibold text-white transition-opacity duration-300 ${
                    d === 0 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {t.titulo}
                </figcaption>
              </motion.figure>
            </li>
          );
        })}
      </motion.ul>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button type="button" className={boton} onClick={() => mover(-1)}>
          <ChevronLeft className="size-5" aria-hidden="true" />
          <span className="sr-only">Trabajo anterior</span>
        </button>
        <p aria-live="polite" className="min-w-16 text-center text-sm font-semibold text-pizarra tabular-nums">
          {activo + 1} / {total}
          <span className="sr-only">: {elementos[activo].titulo}</span>
        </p>
        <button type="button" className={boton} onClick={() => mover(1)}>
          <ChevronRight className="size-5" aria-hidden="true" />
          <span className="sr-only">Trabajo siguiente</span>
        </button>
      </div>
    </div>
  );
}
