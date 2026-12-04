"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, LoaderCircle, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { medir } from "@/components/legal/Analiticas";
import { cn } from "@/lib/utils";

/**
 * Formulario de presupuesto (mismo sistema que el portfolio: Web3Forms).
 *
 * - Con la clave NEXT_PUBLIC_WEB3FORMS_KEY (variable de entorno en Vercel), el
 *   mensaje llega directamente al correo asociado a esa clave en Web3Forms.
 * - Sin clave, no se pierde nada: se abre WhatsApp con el mensaje ya redactado.
 * - "botcheck" es un campo trampa invisible: si un robot lo rellena, Web3Forms
 *   descarta el envío (protección antispam sin captcha).
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const contenedor = { oculto: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const elemento = {
  oculto: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Campo({ id, etiqueta, obligatorio, como = "input", className, children, ...props }) {
  const Etiqueta = como;
  return (
    <motion.label variants={elemento} htmlFor={id} className={cn("group relative block", className)}>
      <span className="text-xs font-semibold tracking-[0.16em] text-pizarra uppercase transition-colors group-focus-within:text-dorado-oscuro">
        {etiqueta}
        {obligatorio && <span className="text-dorado-oscuro"> *</span>}
      </span>
      <Etiqueta
        id={id}
        name={id}
        required={obligatorio}
        className="peer mt-2 block w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-marino-900 placeholder:text-pizarra/50 focus:ring-0 focus:outline-none"
        {...props}
      >
        {children}
      </Etiqueta>
      {/* Línea dorada que crece al escribir en el campo */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-dorado transition-transform duration-500 ease-out peer-focus:scale-x-100"
      />
    </motion.label>
  );
}

export function FormularioPresupuesto({ servicios, whatsapp }) {
  const reducir = useReducedMotion();
  const [estado, setEstado] = useState("inicio"); // inicio | enviando | enviado | error

  function redactarWhatsApp(d) {
    return [
      "Hola, quiero pedir presupuesto.",
      "",
      `Nombre: ${d.get("nombre")}`,
      d.get("telefono") && `Teléfono: ${d.get("telefono")}`,
      d.get("localidad") && `Localidad: ${d.get("localidad")}`,
      d.get("servicio") && `Trabajo: ${d.get("servicio")}`,
      "",
      d.get("mensaje"),
    ]
      .filter((l) => l !== null && l !== undefined && l !== false)
      .join("\n")
      .trim();
  }

  async function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);

    // Sin clave de Web3Forms: se envía por WhatsApp
    if (!ACCESS_KEY) {
      if (whatsapp) {
        window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(redactarWhatsApp(d))}`, "_blank", "noopener,noreferrer");
      }
      return;
    }

    setEstado("enviando");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Nueva solicitud de presupuesto · ${d.get("nombre")}`,
          from_name: "Web Artedecco",
          replyto: d.get("email") || undefined,
          Nombre: d.get("nombre"),
          Teléfono: d.get("telefono"),
          Correo: d.get("email") || "—",
          Localidad: d.get("localidad") || "—",
          Trabajo: d.get("servicio") || "—",
          Mensaje: d.get("mensaje"),
          botcheck: d.get("botcheck") || "",
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error("rechazado");
      setEstado("enviado");
      medir("generate_lead", { metodo: "formulario", trabajo: d.get("servicio") || "sin indicar" });
      form.reset();
    } catch {
      setEstado("error");
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {estado === "enviado" ? (
          <motion.div
            key="enviado"
            role="status"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start bg-piedra p-8 md:p-12"
          >
            <svg viewBox="0 0 52 52" className="size-16 text-dorado" aria-hidden="true">
              <motion.circle
                cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1.5"
                initial={{ pathLength: reducir ? 1 : 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
              <motion.path
                d="M15 27 l7 7 l15 -16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: reducir ? 1 : 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
              />
            </svg>
            <h3 className="mt-6 text-3xl text-marino-900 md:text-4xl">Solicitud enviada</h3>
            <p className="mt-3 max-w-md text-pizarra">
              Gracias. Hemos recibido tu mensaje y te contestaremos lo antes posible.
            </p>
            <button
              type="button"
              onClick={() => setEstado("inicio")}
              className="mt-8 text-sm font-semibold text-marino-900 underline decoration-dorado underline-offset-4"
            >
              Enviar otra solicitud
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="formulario"
            onSubmit={enviar}
            variants={contenedor}
            initial={reducir ? "visible" : "oculto"}
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid gap-8"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <Campo id="nombre" etiqueta="Nombre" obligatorio autoComplete="name" />
              <Campo id="telefono" etiqueta="Teléfono" obligatorio type="tel" inputMode="tel" autoComplete="tel" />
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <Campo id="email" etiqueta="Correo electrónico" type="email" autoComplete="email" placeholder="Opcional" />
              <Campo id="localidad" etiqueta="Localidad" autoComplete="address-level2" placeholder="Ej.: El Ejido" />
            </div>
            <Campo id="servicio" etiqueta="Tipo de trabajo" como="select" defaultValue="" className="[&_select]:appearance-none">
              <option value="">Selecciona una opción</option>
              {servicios.map((s) => (
                <option key={s}>{s}</option>
              ))}
              <option>Otro / no lo tengo claro</option>
            </Campo>
            <Campo
              id="mensaje"
              etiqueta="Cuéntanos qué necesitas"
              obligatorio
              como="textarea"
              rows={4}
              placeholder="Estancias, metros aproximados, estado de las paredes, plazos…"
              className="[&_textarea]:resize-y"
            />

            {/* Campo trampa para robots: invisible para las personas */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <motion.label variants={elemento} className="flex items-start gap-3 text-sm text-pizarra">
              <input type="checkbox" name="privacidad" required className="mt-0.5 size-5 shrink-0 accent-marino-900" />
              <span>
                He leído y acepto la{" "}
                <Link href="/privacidad" className="text-marino-900 underline decoration-dorado underline-offset-4">
                  política de privacidad
                </Link>
                . *
              </span>
            </motion.label>

            <motion.div variants={elemento} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.button
                type="submit"
                disabled={estado === "enviando"}
                whileHover={reducir ? undefined : { y: -2 }}
                whileTap={reducir ? undefined : { scale: 0.97 }}
                className={buttonVariants({ size: "xl", className: "group min-w-56 disabled:opacity-70" })}
              >
                {estado === "enviando" ? (
                  <>
                    <LoaderCircle className="animate-spin" aria-hidden="true" />
                    Enviando…
                  </>
                ) : ACCESS_KEY ? (
                  <>
                    Enviar solicitud
                    <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <MessageCircle aria-hidden="true" />
                    Enviar por WhatsApp
                  </>
                )}
              </motion.button>
              {ACCESS_KEY && whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-marino-900"
                >
                  <MessageCircle className="size-4 text-dorado-oscuro" aria-hidden="true" />
                  Prefiero escribir por WhatsApp
                </a>
              )}
            </motion.div>

            <AnimatePresence>
              {estado === "error" && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="-mt-2 text-sm font-medium text-destructive"
                >
                  No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp.
                </motion.p>
              )}
            </AnimatePresence>
            <p className="-mt-2 text-xs text-pizarra">* Campos obligatorios.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
