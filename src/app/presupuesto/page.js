import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Aparecer } from "@/components/animacion/Aparecer";
import { FormularioPresupuesto } from "@/components/contacto/FormularioPresupuesto";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { enlaceTelefono, enlaceWhatsApp, site } from "@/config/site";
import { servicios } from "@/content/servicios";

export const metadata = {
  title: "Pedir presupuesto de pintura en El Ejido",
  description:
    "Solicita presupuesto sin compromiso para pintura, decoración o acabados en El Ejido y toda la provincia de Almería. Escríbenos por WhatsApp, llámanos o rellena el formulario.",
  alternates: { canonical: "/presupuesto" },
};

export default function Presupuesto() {
  const { contacto, direccion } = site;
  const telefono = enlaceTelefono();
  const whatsapp = enlaceWhatsApp("Hola, me gustaría pedir presupuesto.");

  const canales = [
    whatsapp && { icono: MessageCircle, titulo: "WhatsApp", valor: contacto.telefonoVisible, href: whatsapp, externo: true },
    telefono && { icono: Phone, titulo: "Teléfono", valor: contacto.telefonoVisible, href: telefono },
    contacto.email && { icono: Mail, titulo: "Correo", valor: contacto.email, href: `mailto:${contacto.email}` },
  ].filter(Boolean);

  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Presupuesto", ruta: "/presupuesto" }]}
        antetitulo="Contacto"
        titulo="Pide tu presupuesto sin compromiso"
        entradilla="Cuéntanos qué necesitas y te respondemos lo antes posible. Si lo prefieres, escríbenos directamente por WhatsApp o llámanos."
      />

      <section className="py-16 md:py-24">
        <div className="contenedor grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl text-marino-900">Formulario de presupuesto</h2>
            <p className="mt-3 mb-10 text-pizarra">
              {process.env.NEXT_PUBLIC_WEB3FORMS_KEY
                ? "Rellena el formulario y te contestaremos lo antes posible."
                : "Al enviarlo se abrirá WhatsApp con tu mensaje ya escrito. Solo tienes que pulsar enviar."}
            </p>
            <FormularioPresupuesto
              servicios={servicios.map((s) => s.nombre)}
              whatsapp={contacto.whatsapp}
            />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <Aparecer retraso={0.15} className="sobre-oscuro relative overflow-hidden bg-marino-900 p-8 text-white shadow-[0_26px_40px_-14px_rgb(10_20_32/0.55)]">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dorado/70 to-transparent" />
              <h2 className="text-2xl">Contacto directo</h2>
              <ul className="mt-6 space-y-5">
                {canales.map(({ icono: Icono, titulo, valor, href, externo }) => (
                  <li key={titulo}>
                    <a
                      href={href}
                      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-start gap-4"
                    >
                      <Icono
                        className="mt-0.5 size-5 shrink-0 text-dorado-claro transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-115"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="block text-xs tracking-[0.18em] text-white/60 uppercase">{titulo}</span>
                        <span className="mt-1 block break-all group-hover:underline">{valor}</span>
                      </span>
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-dorado-claro" aria-hidden="true" />
                  <span>
                    <span className="block text-xs tracking-[0.18em] text-white/60 uppercase">Zona</span>
                    <span className="mt-1 block">
                      Base en {direccion.localidad}. Toda la provincia de {direccion.provincia}, sin límite de
                      desplazamiento.
                    </span>
                  </span>
                </li>
              </ul>
              {contacto.horario && <p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/70">{contacto.horario}</p>}
            </Aparecer>
          </aside>
        </div>
      </section>
    </>
  );
}
