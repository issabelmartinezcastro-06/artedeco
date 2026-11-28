"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Aparición suave al entrar en pantalla (Motion).
 * El contenido está en el HTML desde el principio: Google y los lectores de
 * pantalla lo leen igual; solo cambia la animación.
 * Respeta "reducir movimiento" del sistema.
 */
export function Aparecer({ children, retraso = 0, className, como = "div" }) {
  const reducir = useReducedMotion();
  const Componente = motion[como] ?? motion.div;

  if (reducir) {
    const Etiqueta = como;
    return <Etiqueta className={className}>{children}</Etiqueta>;
  }

  return (
    <Componente
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Componente>
  );
}
