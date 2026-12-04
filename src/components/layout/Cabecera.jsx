"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { MENSAJE_WHATSAPP } from "@/components/contacto/BotonesContacto";
import { Logotipo } from "@/components/marca/Logotipo";
import { buttonVariants } from "@/components/ui/button";
import { enlaceWhatsApp } from "@/config/site";
import { navegacion } from "@/content/navegacion";
import { cn } from "@/lib/utils";

// El botón de presupuesto abre WhatsApp con el mensaje escrito (sin número configurado, va al formulario)
const presupuesto = enlaceWhatsApp(MENSAJE_WHATSAPP);
const destinoPresupuesto = presupuesto
  ? { href: presupuesto, target: "_blank", rel: "noopener noreferrer" }
  : { href: "/presupuesto" };

export function Cabecera() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [conScroll, setConScroll] = useState(false);
  const menu = useRef(null);
  const botonMenu = useRef(null);

  // Fondo sólido al hacer scroll
  useEffect(() => {
    const alScroll = () => setConScroll(window.scrollY > 8);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // Cerrar el menú al cambiar de página (ajuste de estado durante el render, patrón recomendado por React)
  const [rutaAnterior, setRutaAnterior] = useState(ruta);
  if (ruta !== rutaAnterior) {
    setRutaAnterior(ruta);
    setAbierto(false);
  }

  // Con el menú abierto: bloquear el scroll del fondo, llevar el foco al primer enlace y cerrar con Escape
  // (al cerrar con Escape, el foco vuelve al botón del menú)
  useEffect(() => {
    if (!abierto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const fotograma = requestAnimationFrame(() => menu.current?.querySelector("a")?.focus());
    const alTeclear = (e) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      botonMenu.current?.focus();
    };
    window.addEventListener("keydown", alTeclear);
    return () => {
      cancelAnimationFrame(fotograma);
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", alTeclear);
    };
  }, [abierto]);

  const activa = (r) => ruta === r || ruta.startsWith(`${r}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        // Con el menú abierto, fondo sólido sin desenfoque: backdrop-filter
        // haría que el menú (position: fixed) se midiera respecto a la cabecera.
        abierto
          ? "border-border bg-white"
          : conScroll
            ? "border-border bg-white/95 backdrop-blur"
            : "border-transparent bg-white"
      )}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-marino-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="contenedor flex h-16 items-center justify-between md:h-20">
        <Link href="/" aria-label="Artedecco, ir al inicio" className="py-2">
          <Logotipo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navegacion.map((item) => (
            <Link
              key={item.ruta}
              href={item.ruta}
              aria-current={activa(item.ruta) ? "page" : undefined}
              className={cn(
                "relative text-sm font-medium text-pizarra transition-colors hover:text-marino-900",
                "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-dorado after:transition-transform hover:after:scale-x-100",
                activa(item.ruta) && "text-marino-900 after:scale-x-100"
              )}
            >
              {item.nombre}
            </Link>
          ))}
          <a {...destinoPresupuesto} className={buttonVariants({ size: "lg", className: "px-4" })}>
            Pedir presupuesto
          </a>
        </nav>

        <button
          ref={botonMenu}
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-marino-900 lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {abierto && (
          <motion.nav
            ref={menu}
            id="menu-movil"
            aria-label="Principal"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain bg-white md:top-20 lg:hidden"
          >
            <ul className="contenedor flex flex-col py-6">
              {navegacion.map((item) => (
                <li key={item.ruta} className="border-b border-border">
                  <Link
                    href={item.ruta}
                    onClick={() => setAbierto(false)}
                    aria-current={activa(item.ruta) ? "page" : undefined}
                    className="flex items-center justify-between py-5 font-heading text-3xl text-marino-900"
                  >
                    {item.nombre}
                    {activa(item.ruta) && <span className="size-1.5 rounded-full bg-dorado" />}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="contenedor pb-28">
              <a
                {...destinoPresupuesto}
                onClick={() => setAbierto(false)}
                className={buttonVariants({ size: "xl", className: "w-full" })}
              >
                Solicitar presupuesto
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
