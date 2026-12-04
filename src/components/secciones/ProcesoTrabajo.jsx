"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, MessageCircle, PaintRoller, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { LineaTiempo } from "./LineaTiempo";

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
  const reducir = useReducedMotion();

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

        <LineaTiempo pasos={pasos} className="lg:col-span-7" />
      </div>
    </section>
  );
}
