import { BotonesContacto } from "@/components/contacto/BotonesContacto";
import { Aparecer } from "@/components/animacion/Aparecer";

/** Bloque final de llamada a la acción, reutilizado en casi todas las páginas */
export function SeccionCta({
  titulo = "¿Hablamos de tu proyecto?",
  texto = "Cuéntanos qué necesitas y te preparamos un presupuesto sin compromiso. También puedes escribirnos por WhatsApp.",
  mensaje,
}) {
  return (
    <section className="sobre-oscuro relative overflow-hidden bg-marino-900 text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dorado/60 to-transparent" />
      <div className="contenedor py-20 md:py-28">
        <Aparecer className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="antetitulo">Presupuesto sin compromiso</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">{titulo}</h2>
            <p className="mt-5 max-w-xl text-white/75">{texto}</p>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <BotonesContacto tono="oscuro" conLlamada mensaje={mensaje} />
          </div>
        </Aparecer>
      </div>
    </section>
  );
}
