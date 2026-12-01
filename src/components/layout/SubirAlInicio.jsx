"use client";

import { useEffect } from "react";

/**
 * Al pulsar un enlace que apunta a la página en la que ya estás (el nombre de la
 * sección en el menú o en el pie, el logo en la portada, las migas), se vuelve al
 * principio. Los enlaces a otras páginas siguen funcionando como siempre.
 */
export function SubirAlInicio() {
  useEffect(() => {
    function alPulsar(e) {
      // Con Ctrl, Cmd, etc. se respeta lo que hace el navegador (abrir en otra pestaña)
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const enlace = e.target.closest?.("a[href]");
      if (!enlace || enlace.target === "_blank") return;
      const destino = new URL(enlace.href);
      const actual = window.location;
      // Los enlaces con ancla (#...) van a su punto concreto
      if (destino.origin !== actual.origin || destino.pathname !== actual.pathname || destino.hash || destino.search) return;

      e.preventDefault(); // Next ve el clic ya atendido y no vuelve a navegar
      const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Un instante de margen: el menú móvil tiene que cerrarse y devolver el scroll a la página
      window.setTimeout(() => window.scrollTo({ top: 0, behavior: reducir ? "instant" : "smooth" }), 50);
    }
    // En fase de captura, para llegar antes que el enlace de Next
    window.addEventListener("click", alPulsar, true);
    return () => window.removeEventListener("click", alPulsar, true);
  }, []);

  return null;
}
