import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { enlaceTelefono, enlaceWhatsApp } from "@/config/site";
import { cn } from "@/lib/utils";

export const MENSAJE_WHATSAPP = "Hola, me gustaría pedir presupuesto para un trabajo de pintura.";

/**
 * Llamadas a la acción principales: presupuesto + WhatsApp (+ llamar).
 * Los botones de WhatsApp y teléfono solo aparecen si el dato existe en site.js.
 * `tono="oscuro"` para usar sobre fondos marino.
 */
export function BotonesContacto({ tono = "claro", conLlamada = false, className, mensaje }) {
  const whatsapp = enlaceWhatsApp(mensaje ?? MENSAJE_WHATSAPP);
  const telefono = enlaceTelefono();
  const oscuro = tono === "oscuro";

  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <Link
        href="/presupuesto"
        className={buttonVariants({ variant: oscuro ? "dorado" : "default", size: "xl" })}
      >
        Solicitar presupuesto
        <ArrowRight aria-hidden="true" />
      </Link>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: oscuro ? "contorno-claro" : "outline", size: "xl" })}
        >
          <MessageCircle aria-hidden="true" />
          Escribir por WhatsApp
        </a>
      )}
      {conLlamada && telefono && (
        <a
          href={telefono}
          className={buttonVariants({ variant: oscuro ? "contorno-claro" : "outline", size: "xl" })}
        >
          <Phone aria-hidden="true" />
          Llamar
        </a>
      )}
    </div>
  );
}
