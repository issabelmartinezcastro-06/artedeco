"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { useActivaTactil } from "./Activable";

const suave = [0.22, 1, 0.36, 1];

/**
 * Línea de tiempo de pasos: una línea dorada se pinta de arriba abajo al hacer
 * scroll y cada número se rellena de pintura cuando la línea llega a él.
 * Al pasar el ratón (o al llegar al centro de la pantalla en móvil) el paso se
 * ilumina. El texto está en el HTML desde el principio (Google lo lee igual).
 *
 * pasos: [{ titulo, texto, icono? }]. Sin icono, el nodo lleva un punto dorado.
 * compacta: números y títulos más pequeños (páginas de servicio).
 */
export function LineaTiempo({ pasos, compacta = false, className }) {
  const lista = useRef(null);
  const reducir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: lista, offset: ["start 75%", "end 55%"] });
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={lista} className={cn("relative", className)}>
      {/* Carril gris y línea dorada que se pinta con el scroll */}
      <div aria-hidden="true" className="absolute top-2 bottom-2 left-[1.6rem] w-px bg-border md:left-[2.1rem]" />
      <motion.div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[1.6rem] w-[3px] -translate-x-px origin-top rounded-full bg-gradient-to-b from-dorado-claro via-dorado to-dorado-oscuro md:left-[2.1rem]"
        style={{ scaleY: reducir ? 1 : progreso }}
      />

      {pasos.map((paso, i) => (
        <PasoLinea key={paso.titulo} numero={i + 1} {...paso} reducir={reducir} compacta={compacta} />
      ))}
    </ol>
  );
}

function PasoLinea({ numero, titulo, texto, icono: Icono, reducir, compacta }) {
  const ref = useRef(null);
  const activa = useActivaTactil(ref);
  const num = String(numero).padStart(2, "0");
  // Se activa cuando el paso llega a la mitad de la pantalla, más o menos donde va la línea
  const vista = { once: true, margin: "0px 0px -45% 0px" };

  return (
    <motion.li
      ref={ref}
      data-activa={activa ? "" : undefined}
      className={cn(
        "group relative grid grid-cols-[3.2rem_1fr] gap-5 last:pb-0 md:grid-cols-[4.2rem_1fr] md:gap-8",
        compacta ? "pb-10 md:pb-14" : "pb-14 md:pb-20"
      )}
      initial={reducir ? false : "oculto"}
      whileInView="visible"
      viewport={vista}
    >
      {/* Nodo de la línea: se rellena de azul y dorado al llegar; crece al pasar el ratón */}
      <div className="relative z-10 flex justify-center pt-1">
        <span className="transition-[scale] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 group-data-activa:scale-110">
          <motion.span
            className="flex size-[3.2rem] items-center justify-center rounded-full border border-border bg-white text-pizarra shadow-sm transition-shadow duration-500 group-hover:shadow-[0_0_0_6px_rgb(184_151_90/0.18)] group-data-activa:shadow-[0_0_0_6px_rgb(184_151_90/0.18)] md:size-[4.2rem]"
            variants={{
              oculto: { scale: 0.7 },
              visible: {
                scale: 1,
                backgroundColor: "#0e1b2c",
                borderColor: "#b8975a",
                color: "#d4bb8a",
                transition: { duration: 0.6, ease: suave },
              },
            }}
          >
            {Icono ? (
              <Icono
                className="size-5 transition-[rotate] duration-500 group-hover:-rotate-12 group-data-activa:-rotate-12 md:size-6"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            ) : (
              <span aria-hidden="true" className="size-2.5 rounded-full bg-current md:size-3" />
            )}
          </motion.span>
        </span>
      </div>

      <div className="relative">
        {/* Número grande: contorno que se llena de pintura de abajo arriba */}
        <div
          aria-hidden="true"
          className={cn(
            "relative inline-block font-heading leading-none",
            compacta ? "text-6xl md:text-7xl" : "text-7xl md:text-8xl"
          )}
        >
          <span className="text-transparent [-webkit-text-stroke:1px_var(--color-dorado)]">{num}</span>
          <motion.span
            className="absolute inset-0 text-dorado transition-colors duration-500 group-hover:text-dorado-oscuro group-data-activa:text-dorado-oscuro"
            variants={{
              oculto: { clipPath: "inset(100% 0 0 0)" },
              visible: { clipPath: "inset(0% 0 0 0)", transition: { duration: 0.9, delay: 0.15, ease: suave } },
            }}
          >
            {num}
          </motion.span>
        </div>

        <motion.div
          variants={{
            oculto: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.25, ease: suave } },
          }}
        >
          <h3
            className={cn(
              "mt-3 leading-tight text-marino-900 transition-[color,translate] duration-500 group-hover:translate-x-1.5 group-hover:text-dorado-oscuro group-data-activa:translate-x-1.5 group-data-activa:text-dorado-oscuro",
              compacta ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"
            )}
          >
            <span className="sr-only">Paso {numero}: </span>
            {titulo}
          </h3>
          <p className="mt-3 max-w-md leading-relaxed text-pizarra">{texto}</p>
        </motion.div>
      </div>
    </motion.li>
  );
}
