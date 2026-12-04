"use client";

import * as React from "react";
import Link from "next/link";
import { useActivaTactil } from "@/components/secciones/Activable";

/**
 * Enlace que se marca con `data-activa` mientras cruza el centro de la pantalla
 * en táctil, para que `data-activa:` y `group-data-activa:` imiten el hover.
 */
export function EnlaceActivable({ activable = true, children, ...props }) {
  const ref = React.useRef(null);
  const activa = useActivaTactil(ref, activable);

  return (
    <Link ref={ref} data-activa={activa ? "" : undefined} {...props}>
      {children}
    </Link>
  );
}
