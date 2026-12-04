"use client";

import * as React from "react";
import { useInView } from "motion/react";

const SIN_RATON = "(hover: none)";

function suscribir(avisar) {
  const consulta = window.matchMedia(SIN_RATON);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

/**
 * En pantallas táctiles no existe el "pasar el ratón". Devuelve true mientras el
 * elemento cruza el centro de la pantalla de un móvil o tablet; con ratón, siempre false.
 * Se usa para poner `data-activa` y dar con `data-activa:` / `group-data-activa:`
 * el mismo aspecto que el hover.
 */
export function useActivaTactil(ref, activable = true) {
  const tactil = React.useSyncExternalStore(
    suscribir,
    () => window.matchMedia(SIN_RATON).matches,
    () => false
  );
  // Franja muy fina en mitad de la pantalla: en una columna se activa un elemento cada vez
  const enElCentro = useInView(ref, { margin: "-49% 0px -49% 0px" });
  return activable && tactil && enElCentro;
}

/** Cualquier etiqueta (div, li…) que se marca con `data-activa` en táctil. */
export function Activable({ como: Etiqueta = "div", activable = true, children, ...props }) {
  const ref = React.useRef(null);
  const activa = useActivaTactil(ref, activable);
  return (
    <Etiqueta ref={ref} data-activa={activa ? "" : undefined} {...props}>
      {children}
    </Etiqueta>
  );
}
