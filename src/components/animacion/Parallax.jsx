"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Efectos ligados al scroll en la portada (GSAP + ScrollTrigger):
 *  - [data-parallax]: la imagen baja más despacio que la página (profundidad).
 *  - [data-hero-texto]: el texto sube y se desvanece al salir de pantalla.
 *  - [data-hero-detalle]: elementos secundarios que se van antes.
 *
 * La entrada inicial va con CSS (globals.css), no con JavaScript: así no hay
 * parpadeo al cargar y no se retrasa el LCP (lo que tarda en verse lo principal).
 * Con "reducir movimiento" activado en el sistema, no se anima nada.
 */
export function Parallax({ children, className }) {
  const ambito = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrollTrigger = { trigger: ambito.current, start: "top top", end: "bottom top", scrub: true };
        gsap.fromTo("[data-parallax]", { yPercent: 0, scale: 1.04 }, { yPercent: 14, scale: 1.12, ease: "none", scrollTrigger });
        gsap.to("[data-hero-texto]", { yPercent: -18, opacity: 0.15, ease: "none", scrollTrigger });
        gsap.to("[data-hero-detalle]", { y: -40, opacity: 0, ease: "none", scrollTrigger: { ...scrollTrigger, end: "40% top" } });
      });
    },
    { scope: ambito }
  );

  return (
    <div ref={ambito} className={className}>
      {children}
    </div>
  );
}
