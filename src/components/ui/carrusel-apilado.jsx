"use client";

import * as React from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Carrusel de tarjetas apiladas en abanico: la central va recta y las de los
 * lados giran, bajan y encogen. Sigue al dedo al arrastrar; también se pasa
 * tocando una tarjeta lateral, con las flechas o con el teclado, y da la vuelta
 * sin fin. Todas las fotos y sus textos están en el HTML desde el principio.
 */

const VISIBLES = 2; // tarjetas a cada lado de la central
const SEPARACION = 0.48; // parte del ancho de una tarjeta que hay que arrastrar para pasar a la siguiente
const MUELLE = { type: "spring", stiffness: 300, damping: 32, mass: 0.7, restDelta: 0.001 };

/** Resto siempre positivo, para dar la vuelta en los dos sentidos */
const vuelta = (n, total) => ((n % total) + total) % total;

/**
 * Una tarjeta. Su sitio se calcula a partir de `posicion`, que admite decimales:
 * así sigue al dedo en todo momento, sin volver a pintar el componente.
 */
function Tarjeta({ elemento: t, indice, total, posicion, activa, alElegir }) {
  // Distancia con signo (con decimales) hasta el centro, por el camino más corto
  const d = useTransform(posicion, (p) => vuelta(indice - p + total / 2, total) - total / 2);
  const x = useTransform(d, (v) => `${v * 56}%`);
  const y = useTransform(d, (v) => `${v * v * 2.2}%`);
  const rotate = useTransform(d, (v) => v * 7.5);
  const scale = useTransform(d, (v) => 1 - Math.abs(v) * 0.07);
  const opacity = useTransform(d, (v) => Math.min(1, Math.max(0, VISIBLES + 1 - Math.abs(v))));
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  const pointerEvents = useTransform(d, (v) => (Math.abs(v) < VISIBLES + 0.5 ? "auto" : "none"));
  const sombreado = useTransform(d, (v) => Math.min(Math.abs(v), VISIBLES) * 0.18);
  const rotulo = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 2));

  return (
    <motion.li
      aria-current={activa ? "true" : undefined}
      className="pointer-events-none absolute inset-x-0 top-2 flex justify-center"
      style={{ zIndex }}
    >
      <motion.figure
        className="relative aspect-[3/4] w-52 overflow-hidden rounded-2xl bg-marino-800 shadow-[0_0_40px_6px_rgb(10_20_32/0.58),0_26px_40px_-14px_rgb(10_20_32/0.55)] will-change-transform sm:w-64 lg:w-[19rem]"
        style={{ x, y, rotate, scale, opacity, pointerEvents, transformOrigin: "50% 100%" }}
        onClick={() => alElegir(Math.round(d.get()))}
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
        <motion.div aria-hidden="true" className="absolute inset-0 bg-marino-950" style={{ opacity: sombreado }} />
        <span className="absolute top-3 right-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white px-3 py-1 text-[0.65rem] font-bold tracking-widest text-marino-900 uppercase">
          {t.etiqueta}
        </span>
        <motion.figcaption
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-marino-950/85 to-transparent px-4 pt-14 pb-5 text-center font-semibold text-white"
          style={{ opacity: rotulo }}
        >
          {t.titulo}
        </motion.figcaption>
      </motion.figure>
    </motion.li>
  );
}

/** Con menos de 7 tarjetas se verían saltar de un lado a otro al dar la vuelta */
export function CarruselApilado({ elementos, etiqueta }) {
  const total = elementos.length;
  const posicion = useMotionValue(0); // tarjeta que está en el centro (sin límite y con decimales)
  const [activo, setActivo] = React.useState(0);
  const lista = React.useRef(null);
  const destino = React.useRef(0);
  const inicio = React.useRef(0);
  const arrastrando = React.useRef(false);
  const reducir = useReducedMotion();

  useMotionValueEvent(posicion, "change", (p) => setActivo(vuelta(Math.round(p), total)));

  /** Píxeles que hay que arrastrar para avanzar una tarjeta (depende del tamaño de pantalla) */
  const anchoPaso = () => (lista.current?.querySelector("figure")?.offsetWidth ?? 220) * SEPARACION;

  function irA(n, velocidad = 0) {
    destino.current = n;
    if (reducir) {
      posicion.jump(n);
      setActivo(vuelta(n, total)); // jump no avisa del cambio
    } else {
      animate(posicion, n, { ...MUELLE, velocity: velocidad });
    }
  }

  // Parte del destino anterior: dos pulsaciones seguidas avanzan dos tarjetas
  const mover = (pasos) => irA(destino.current + pasos);

  function alPulsarTecla(e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    mover(e.key === "ArrowRight" ? 1 : -1);
  }

  function alEmpezar() {
    arrastrando.current = true;
    posicion.stop();
    inicio.current = posicion.get();
  }

  function alArrastrar(_, { offset }) {
    posicion.set(inicio.current - offset.x / anchoPaso());
  }

  function alSoltar(_, { velocity }) {
    const velocidad = -velocity.x / anchoPaso();
    // El impulso del gesto decide dónde termina, como mucho dos tarjetas más allá
    const impulso = Math.max(-VISIBLES, Math.min(VISIBLES, velocidad * 0.18));
    irA(Math.round(posicion.get() + impulso), velocidad);
  }

  const boton =
    "flex size-12 items-center justify-center rounded-full border border-marino-900/20 bg-white text-marino-900 transition-colors hover:bg-marino-900 hover:text-white";

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={etiqueta} onKeyDown={alPulsarTecla}>
      <motion.ul
        ref={lista}
        // isolate: los z-index de las tarjetas no salen del carrusel (si no, tapan el menú móvil)
        // pan-y: en el móvil se puede seguir bajando por la página con el dedo sobre las fotos
        className="relative isolate h-[22rem] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[27rem] lg:h-[31rem]"
        onPointerDown={() => {
          arrastrando.current = false;
          // Tocar el carrusel mientras se mueve lo detiene donde esté
          posicion.stop();
          destino.current = Math.round(posicion.get());
        }}
        onPointerUp={() => {
          // Si fue un toque sin arrastre, termina de colocar la tarjeta
          if (!arrastrando.current) irA(destino.current);
        }}
        onPointerCancel={() => {
          // El navegador se queda el gesto para bajar por la página
          if (!arrastrando.current) irA(destino.current);
        }}
        onPanStart={alEmpezar}
        onPan={alArrastrar}
        onPanEnd={alSoltar}
      >
        {elementos.map((t, i) => (
          <Tarjeta
            key={t.clave}
            elemento={t}
            indice={i}
            total={total}
            posicion={posicion}
            activa={i === activo}
            alElegir={(d) => {
              if (!arrastrando.current && d !== 0) mover(d);
            }}
          />
        ))}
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
