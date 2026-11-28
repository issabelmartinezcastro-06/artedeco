"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Efecto de profundidad (parallax) con GSAP + ScrollTrigger:
 * al hacer scroll, la imagen [data-parallax] se desplaza más despacio que el texto.
 *
 * La entrada inicial de la portada va con CSS (clase .entrada en globals.css),
 * no con JavaScript: así no hay parpadeo al cargar y no se retrasa el LCP
 * (el tiempo que tarda en verse el elemento principal, que Google mide).
 */
export function Parallax({ children, className }) {
  const ambito = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-parallax]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: ambito.current, start: "top top", end: "bottom top", scrub: true },
        });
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
