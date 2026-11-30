"use client";

import * as React from "react";
import Link from "next/link";
import { useInView } from "motion/react";

const SIN_RATON = "(hover: none)";

function suscribir(avisar) {
  const consulta = window.matchMedia(SIN_RATON);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

/**
 * En pantallas táctiles no existe el "pasar el ratón". Este enlace se marca con
 * `data-activa` mientras cruza el centro de la pantalla, y los estilos
 * `data-activa:` y `group-data-activa:` le dan el mismo aspecto que el hover.
 */
export function EnlaceActivable({ activable = true, children, ...props }) {
  const ref = React.useRef(null);
  const tactil = React.useSyncExternalStore(
    suscribir,
    () => window.matchMedia(SIN_RATON).matches,
    () => false
  );
  // Franja muy fina en mitad de la pantalla: en una columna se activa una tarjeta cada vez
  const enElCentro = useInView(ref, { margin: "-49% 0px -49% 0px" });

  return (
    <Link ref={ref} data-activa={activable && tactil && enElCentro ? "" : undefined} {...props}>
      {children}
    </Link>
  );
}
