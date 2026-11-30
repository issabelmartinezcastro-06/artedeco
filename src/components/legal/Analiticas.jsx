"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { buttonVariants } from "@/components/ui/button";

/**
 * Google Analytics con consentimiento previo (LSSI art. 22.2 + RGPD + guía de cookies de la AEPD).
 *
 * - Sin la variable NEXT_PUBLIC_GA_ID no se muestra nada (ni aviso ni Analytics).
 * - Analytics NO se carga hasta que la persona pulsa "Aceptar". Si rechaza, no se carga nunca.
 * - "Aceptar" y "Rechazar" tienen el mismo aspecto, como pide la AEPD.
 * - La elección se guarda en este navegador. Se puede cambiar desde "Configurar cookies"
 *   (pie de página y página de cookies), que vuelve a abrir el aviso.
 * - Con Analytics activo se miden también los contactos: envío del formulario,
 *   clics en WhatsApp, teléfono y correo (ver la función medir).
 * - El mapa de zonas envía "mapa_zona" (parámetro zona) y "mapa_municipio" (parámetros
 *   municipio y zona). Para ver el ranking de municipios en Analytics hay que crear allí
 *   la dimensión personalizada de evento "municipio".
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLAVE = "artedeco-cookies"; // "aceptadas" | "rechazadas"
const EVENTO_ABRIR = "artedeco:configurar-cookies";

/** Envía un evento a Analytics solo si la persona lo ha aceptado y ya está cargado. */
export function medir(evento, parametros = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", evento, parametros);
  }
}

/** Vuelve a mostrar el aviso de cookies para cambiar la elección. */
export function abrirConfiguracionCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}

/** Borra las cookies de Analytics (_ga, _ga_XXXX) de este dominio. */
function borrarCookiesAnalytics() {
  const dominio = window.location.hostname;
  document.cookie.split(";").forEach((c) => {
    const nombre = c.split("=")[0].trim();
    if (nombre === "_ga" || nombre.startsWith("_ga_")) {
      for (const d of [dominio, `.${dominio}`, ""]) {
        document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
      }
    }
  });
}

/* La elección se lee de localStorage como "almacén externo" (useSyncExternalStore). */
const EVENTO_CAMBIO = "artedeco:cookies-cambio";

function suscribir(avisar) {
  window.addEventListener(EVENTO_CAMBIO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO_CAMBIO, avisar);
    window.removeEventListener("storage", avisar);
  };
}
const leerEleccion = () => window.localStorage.getItem(CLAVE) ?? "pendiente";
// En el servidor no hay elección: null (no se pinta nada hasta llegar al navegador)
const leerEleccionServidor = () => null;

export function Analiticas() {
  const eleccion = useSyncExternalStore(suscribir, leerEleccion, leerEleccionServidor);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const abrir = () => setAbierto(true);
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);

  // Clics en WhatsApp, teléfono y correo (en cualquier parte de la web)
  useEffect(() => {
    if (eleccion !== "aceptadas") return;
    function alPulsar(e) {
      const enlace = e.target.closest?.("a[href]");
      if (!enlace) return;
      const href = enlace.getAttribute("href");
      if (href.includes("wa.me/")) medir("clic_whatsapp");
      else if (href.startsWith("tel:")) medir("clic_telefono");
      else if (href.startsWith("mailto:")) medir("clic_correo");
    }
    document.addEventListener("click", alPulsar);
    return () => document.removeEventListener("click", alPulsar);
  }, [eleccion]);

  function guardar(valor) {
    const antes = eleccion;
    window.localStorage.setItem(CLAVE, valor);
    setAbierto(false);
    if (valor === "rechazadas" && antes === "aceptadas") {
      // Retirar el consentimiento: se borran las cookies y se recarga sin Analytics
      borrarCookiesAnalytics();
      window.location.reload();
      return;
    }
    window.dispatchEvent(new Event(EVENTO_CAMBIO));
  }

  if (!GA_ID || eleccion === null) return null;

  const mostrarAviso = eleccion === "pendiente" || abierto;
  const boton = buttonVariants({ variant: "claro", size: "xl", className: "flex-1 sm:flex-none" });

  return (
    <>
      {eleccion === "aceptadas" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      {mostrarAviso && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="titulo-cookies"
          className="sobre-oscuro fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-marino-950 pb-[env(safe-area-inset-bottom)] text-white shadow-2xl"
        >
          <div className="contenedor flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <h2 id="titulo-cookies" className="text-lg">
                Cookies de análisis
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Con tu permiso usamos Google Analytics para saber cuántas personas visitan la web y qué páginas
                consultan. Solo se activan si pulsas «Aceptar», y puedes cambiar de opinión cuando quieras.{" "}
                <Link href="/cookies" className="underline underline-offset-4 hover:text-white">
                  Más información
                </Link>
                .
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" className={boton} onClick={() => guardar("rechazadas")}>
                Rechazar
              </button>
              <button type="button" className={boton} onClick={() => guardar("aceptadas")}>
                Aceptar
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/** Botón para reabrir el aviso (pie de página y página de cookies). */
export function BotonConfigurarCookies({ className }) {
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={abrirConfiguracionCookies} className={className}>
      Configurar cookies
    </button>
  );
}
