"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Formulario de presupuesto.
 *
 * Funciona sin servidor ni base de datos: al enviarlo, abre WhatsApp (o el correo)
 * con el mensaje ya redactado y es el propio cliente quien lo envía.
 * Ventajas: no guardamos datos personales en la web (menos obligaciones de
 * protección de datos) y Juanra recibe el aviso donde ya trabaja.
 *
 * Si más adelante se quiere recibir por correo automáticamente, se puede
 * añadir una Server Action con un servicio de envío de emails.
 */
export function FormularioPresupuesto({ servicios, whatsapp, email }) {
  const [error, setError] = useState("");

  function redactar(form) {
    const d = new FormData(form);
    const lineas = [
      "Hola, quiero pedir presupuesto.",
      "",
      `Nombre: ${d.get("nombre")}`,
      d.get("telefono") && `Teléfono: ${d.get("telefono")}`,
      d.get("localidad") && `Localidad: ${d.get("localidad")}`,
      d.get("servicio") && `Trabajo: ${d.get("servicio")}`,
      "",
      d.get("mensaje"),
    ];
    return lineas.filter((l) => l !== null && l !== undefined && l !== false).join("\n").trim();
  }

  function enviar(e, canal) {
    e.preventDefault();
    const form = e.currentTarget.form ?? e.currentTarget;
    if (!form.reportValidity()) {
      setError("Revisa los campos marcados.");
      return;
    }
    setError("");
    const texto = redactar(form);
    if (canal === "email" && email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent("Solicitud de presupuesto")}&body=${encodeURIComponent(texto)}`;
      return;
    }
    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
    }
  }

  const campo =
    "mt-2 block w-full rounded-md border border-input bg-white px-4 py-3 text-base text-marino-900 placeholder:text-pizarra/60 focus:border-dorado focus:ring-2 focus:ring-dorado/30 focus:outline-none";
  const etiqueta = "text-sm font-semibold text-marino-900";

  return (
    <form onSubmit={(e) => enviar(e, whatsapp ? "whatsapp" : "email")} className="grid gap-6" noValidate={false}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className={etiqueta}>Nombre *</span>
          <input name="nombre" required autoComplete="name" className={campo} />
        </label>
        <label className="block">
          <span className={etiqueta}>Teléfono</span>
          <input name="telefono" type="tel" autoComplete="tel" inputMode="tel" className={campo} />
        </label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className={etiqueta}>Localidad</span>
          <input name="localidad" autoComplete="address-level2" placeholder="Ej.: El Ejido" className={campo} />
        </label>
        <label className="block">
          <span className={etiqueta}>Tipo de trabajo</span>
          <select name="servicio" defaultValue="" className={cn(campo, "appearance-none")}>
            <option value="">Selecciona una opción</option>
            {servicios.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Otro / no lo tengo claro</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className={etiqueta}>Cuéntanos qué necesitas *</span>
        <textarea
          name="mensaje"
          required
          rows={5}
          placeholder="Estancias, metros aproximados, estado de las paredes, plazos…"
          className={cn(campo, "resize-y")}
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-pizarra">
        <input type="checkbox" name="privacidad" required className="mt-0.5 size-5 shrink-0 accent-marino-900" />
        <span>
          He leído la <Link href="/privacidad" className="underline decoration-dorado underline-offset-4">política de privacidad</Link>.
          El mensaje se enviará desde mi WhatsApp o mi correo. *
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        {whatsapp && (
          <button type="submit" className={buttonVariants({ size: "xl" })}>
            <MessageCircle aria-hidden="true" />
            Enviar por WhatsApp
          </button>
        )}
        {email && (
          <button
            type={whatsapp ? "button" : "submit"}
            onClick={whatsapp ? (e) => enviar(e, "email") : undefined}
            className={buttonVariants({ variant: whatsapp ? "outline" : "default", size: "xl" })}
          >
            <Mail aria-hidden="true" />
            Enviar por correo
          </button>
        )}
      </div>
      <p className="text-xs text-pizarra">* Campos obligatorios. Esta web no guarda los datos del formulario.</p>
    </form>
  );
}
