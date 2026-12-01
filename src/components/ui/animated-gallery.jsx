"use client";

import * as React from "react";
import { cubicBezier, motion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Piezas de la galería animada ("Animated Gallery"): la rejilla aparece inclinada,
 * se endereza al bajar y después las columnas se desplazan.
 * Los recorridos (cuánto se inclina, cuánto sube cada columna) se pasan como props.
 */

const ContainerScrollContext = React.createContext(null);

// El muelle sigue al scroll sin rebotar: convierte los saltos de la rueda en un movimiento continuo
const MUELLE = { stiffness: 110, damping: 26, mass: 0.4, restDelta: 0.0002 };
const frenar = cubicBezier(0.33, 1, 0.68, 1);
const arrancarSuave = cubicBezier(0.4, 0.2, 0.6, 0.8);

function useContainerScrollContext() {
  const contexto = React.useContext(ContainerScrollContext);
  if (!contexto) throw new Error("Este componente debe ir dentro de <ContainerScroll>");
  return contexto;
}

export function ContainerScroll({ children, className, style, ref, muelle = MUELLE, ...props }) {
  const propio = React.useRef(null);
  const scrollRef = ref ?? propio;
  // 0 cuando el bloque llega arriba de la pantalla, 1 cuando termina
  const { scrollYProgress: scroll } = useScroll({ target: scrollRef, offset: ["start start", "end end"] });
  const scrollYProgress = useSpring(scroll, muelle);
  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress }}>
      <div ref={scrollRef} className={cn("relative min-h-[120vh]", className)} style={style} {...props}>
        {children}
      </div>
    </ContainerScrollContext.Provider>
  );
}

export function ContainerSticky({ className, style, ...props }) {
  return (
    <div
      // overflow-clip: al enfocar con el teclado, el navegador no puede mover el contenido por su cuenta
      className={cn("sticky top-0 left-0 w-full overflow-clip", className)}
      style={{ perspective: "1000px", perspectiveOrigin: "center top", transformStyle: "preserve-3d", ...style }}
      {...props}
    />
  );
}

/** Rejilla que pasa de inclinada a plana entre el principio y `fin` (progreso de 0 a 1) */
export function GalleryContainer({ children, className, style, fin = 0.5, inclinacion = 75, escala = 1.2, ...props }) {
  const { scrollYProgress } = useContainerScrollContext();
  const rotateX = useTransform(scrollYProgress, [0, fin], [inclinacion, 0], { ease: frenar });
  const scale = useTransform(scrollYProgress, [0, fin], [escala, 1], { ease: frenar });
  return (
    <motion.div
      className={cn("relative grid w-full gap-2 will-change-transform", className)}
      style={{ rotateX, scale, transformStyle: "preserve-3d", transformOrigin: "50% 0%", ...style }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Columna que se desplaza de yRange[0] a yRange[1] durante el tramo `tramo` del scroll */
export function GalleryCol({ className, style, yRange = [0, 0], tramo = [0.5, 1], ...props }) {
  const { scrollYProgress } = useContainerScrollContext();
  const y = useTransform(scrollYProgress, tramo, yRange, { ease: arrancarSuave });
  return (
    <motion.div className={cn("relative flex w-full flex-col gap-2 will-change-transform", className)} style={{ y, ...style }} {...props} />
  );
}

const desenfoque = {
  hidden: { filter: "blur(10px)", opacity: 0 },
  visible: { filter: "blur(0px)", opacity: 1 },
};

/** Hace aparecer a sus hijos <ContainerAnimated> uno detrás de otro */
export function ContainerStagger({ className, viewport, transition, ...props }) {
  return (
    <motion.div
      className={cn("relative", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, ...viewport }}
      transition={{ staggerChildren: 0.1, ...transition }}
      {...props}
    />
  );
}

export function ContainerAnimated({ className, transition, ...props }) {
  return (
    <motion.div
      className={className}
      variants={desenfoque}
      transition={transition ?? { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
