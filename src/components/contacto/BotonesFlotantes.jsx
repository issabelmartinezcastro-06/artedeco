import { MessageCircle, Phone } from "lucide-react";
import { enlaceTelefono, enlaceWhatsApp, site } from "@/config/site";
import { MENSAJE_WHATSAPP } from "./BotonesContacto";

/**
 * WhatsApp y Llamar fijos en el borde derecho, en portátil y escritorio.
 * En móvil hace ese papel la barra inferior (BarraContactoMovil).
 * Al pasar el ratón o enfocar con el teclado se despliega el texto.
 */
export function BotonesFlotantes() {
  const whatsapp = enlaceWhatsApp(MENSAJE_WHATSAPP);
  const telefono = enlaceTelefono();
  if (!telefono && !whatsapp) return null;

  const opciones = [
    whatsapp && { href: whatsapp, icono: MessageCircle, texto: "Escribir por WhatsApp", externo: true },
    telefono && { href: telefono, icono: Phone, texto: `Llamar al ${site.contacto.telefonoVisible}` },
  ].filter(Boolean);

  return (
    <nav
      aria-label="Contacto rápido"
      className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 md:flex"
    >
      {opciones.map(({ href, icono: Icono, texto, externo }) => (
        <a
          key={href}
          href={href}
          {...(externo && { target: "_blank", rel: "noopener noreferrer" })}
          className="group flex h-12 items-center rounded-l-full border border-r-0 border-white/40 bg-dorado pl-1 text-marino-950 shadow-[0_8px_24px_rgb(10_20_32/0.4)] transition-colors hover:bg-dorado-claro"
        >
          <span className="flex size-11 shrink-0 items-center justify-center">
            <Icono className="size-5" aria-hidden="true" />
          </span>
          {/* El texto está siempre en el enlace (lectores de pantalla); solo se ve al desplegar */}
          <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-56 group-hover:pr-4 group-focus-visible:max-w-56 group-focus-visible:pr-4">
            {texto}
          </span>
        </a>
      ))}
    </nav>
  );
}
