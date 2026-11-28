import { MessageCircle, Phone } from "lucide-react";
import { enlaceTelefono, enlaceWhatsApp } from "@/config/site";
import { MENSAJE_WHATSAPP } from "./BotonesContacto";

/**
 * Barra fija inferior solo en móvil: llamar y WhatsApp siempre a un toque.
 * En móvil es la forma más rápida de que un cliente contacte.
 */
export function BarraContactoMovil() {
  const telefono = enlaceTelefono();
  const whatsapp = enlaceWhatsApp(MENSAJE_WHATSAPP);
  if (!telefono && !whatsapp) return null;

  return (
    <nav
      aria-label="Contacto rápido"
      className="fixed inset-x-0 bottom-0 z-40 grid auto-cols-fr grid-flow-col border-t border-white/10 bg-marino-900/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      {telefono && (
        <a
          href={telefono}
          className="flex h-14 items-center justify-center gap-2 text-sm font-semibold text-white"
        >
          <Phone className="size-[18px] text-dorado-claro" aria-hidden="true" />
          Llamar
        </a>
      )}
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 border-l border-white/10 text-sm font-semibold text-white"
        >
          <MessageCircle className="size-[18px] text-dorado-claro" aria-hidden="true" />
          WhatsApp
        </a>
      )}
    </nav>
  );
}
