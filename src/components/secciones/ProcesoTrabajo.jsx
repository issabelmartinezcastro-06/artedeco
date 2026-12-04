"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardList, MessageCircle, PaintRoller, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const pasos = [
  {
    icono: MessageCircle,
    titulo: "Nos cuentas tu idea",
    texto: "Por WhatsApp, por teléfono o con el formulario de presupuesto. Sin compromiso.",
  },
  {
    icono: ClipboardList,
    titulo: "Visita y presupuesto",
    texto: "Vemos el estado de las superficies y te damos un presupuesto detallado y cerrado.",
  },
  {
    icono: PaintRoller,
    titulo: "Trabajo cuidado",
    texto: "Protegemos tu casa, preparamos cada superficie y aplicamos el acabado acordado.",
  },
  {
    icono: Sparkles,
    titulo: "Revisión final",
    texto: "Repasamos contigo el resultado y entregamos todo limpio y recogido.",
  },
];

const suave = [0.22, 1, 0.36, 1];

/**
 * "Cómo trabajamos": una línea dorada se pinta de arriba abajo al hacer
 * scroll y cada número se rellena de pintura cuando la línea llega a él.
 * El texto está en el HTML desde el principio (Google lo lee igual).
 */
export function ProcesoTrabajo() {
  const lista = useRef(null);
  const reducir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: lista, offset: ["start 75%", "end 55%"] });
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section aria-labelledby="titulo-proceso" className="relative overflow-x-clip py-20 md:py-32">
      {/* Mancha de color muy suave de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 size-[34rem] rounded-full bg-dorado-claro/15 blur-3xl"
      />

      <div className="contenedor relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Titular fijo mientras bajan los pasos (escritorio) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <motion.p
              className="antetitulo"
              initial={reducir ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: suave }}
            >
              Cómo trabajamos
            </motion.p>
            <h2 id="titulo-proceso" className="mt-5 text-[2.7rem] leading-[1.02] text-marino-900 md:text-6xl">
              De la primera llamada a la última{" "}
              <span className="relative inline-block whitespace-nowrap">
                <em className="text-dorado-oscuro">pincelada</em>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-[0.2em] w-full text-dorado"
                >
                  <motion.path
                    d="M2 16 C 60 6, 120 4, 180 10 S 270 18, 298 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={reducir ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-pizarra">
              Sabes en todo momento qué vamos a hacer, cuánto va a costar y cuándo estará terminado. Sin sorpresas.
            </p>
            <Link
              href="/presupuesto"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-marino-900"
            >
              <span className="underline decoration-dorado underline-offset-[6px] group-hover:decoration-2">
                Empezar por el paso 1
              </span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Línea de tiempo */}
        <ol ref={lista} className="relative lg:col-span-7">
          {/* Carril gris y línea dorada que se pinta con el scroll */}
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[1.6rem] w-px bg-border md:left-[2.1rem]" />
          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[1.6rem] w-[3px] -translate-x-px origin-top rounded-full bg-gradient-to-b from-dorado-claro via-dorado to-dorado-oscuro md:left-[2.1rem]"
            style={{ scaleY: reducir ? 1 : progreso }}
          />

          {pasos.map(({ icono: Icono, titulo, texto }, i) => (
            <PasoProceso key={titulo} numero={i + 1} titulo={titulo} texto={texto} Icono={Icono} reducir={reducir} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function PasoProceso({ numero, titulo, texto, Icono, reducir }) {
  const num = String(numero).padStart(2, "0");
  // Se activa cuando el paso llega a la mitad de la pantalla, más o menos donde va la línea
  const vista = { once: true, margin: "0px 0px -45% 0px" };

  return (
    <motion.li
      className="group relative grid grid-cols-[3.2rem_1fr] gap-5 pb-14 last:pb-0 md:grid-cols-[4.2rem_1fr] md:gap-8 md:pb-20"
      initial={reducir ? false : "oculto"}
      whileInView="visible"
      viewport={vista}
    >
      {/* Nodo de la línea: se rellena de dorado al llegar */}
      <div className="relative z-10 flex justify-center pt-1">
        <motion.span
          className="flex size-[3.2rem] items-center justify-center rounded-full border border-border bg-white text-pizarra shadow-sm md:size-[4.2rem]"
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
          <Icono className="size-5 md:size-6" strokeWidth={1.5} aria-hidden="true" />
        </motion.span>
      </div>

      <div className="relative">
        {/* Número grande: contorno que se llena de pintura de abajo arriba */}
        <div aria-hidden="true" className="relative inline-block font-heading text-7xl leading-none md:text-8xl">
          <span className="text-transparent [-webkit-text-stroke:1px_var(--color-dorado)]">{num}</span>
          <motion.span
            className="absolute inset-0 text-dorado"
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
          <h3 className="mt-3 text-3xl leading-tight text-marino-900 md:text-4xl">
            <span className="sr-only">Paso {numero}: </span>
            {titulo}
          </h3>
          <p className="mt-3 max-w-md leading-relaxed text-pizarra">{texto}</p>
        </motion.div>
      </div>
    </motion.li>
  );
}
