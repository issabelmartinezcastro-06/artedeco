import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EnlaceActivable } from "./EnlaceActivable";
import { IconoServicio } from "./IconoServicio";

export function TarjetaServicio({ servicio, numero, conSombra = false }) {
  return (
    <EnlaceActivable
      activable={conSombra}
      href={`/servicios/${servicio.slug}`}
      // z-10 al pasar el ratón (o al llegar al centro en móvil): la sombra tapa a las vecinas y la tarjeta parece levantarse
      className={cn(
        "group relative flex h-full flex-col bg-white p-7 transition-colors duration-300 hover:bg-marino-900 data-activa:bg-marino-900 md:p-8",
        conSombra &&
          "transition-[background-color,box-shadow] duration-500 hover:z-10 hover:shadow-[0_0_40px_6px_rgb(10_20_32/0.45),0_26px_40px_-14px_rgb(10_20_32/0.55)] data-activa:z-10 data-activa:shadow-[0_0_40px_6px_rgb(10_20_32/0.45),0_26px_40px_-14px_rgb(10_20_32/0.55)]"
      )}
    >
      <div className="flex items-start justify-between">
        <IconoServicio
          nombre={servicio.icono}
          className="size-8 text-dorado-oscuro transition-colors group-hover:text-dorado-claro group-data-activa:text-dorado-claro"
        />
        {numero && (
          <span className="font-heading text-lg text-pizarra/60 transition-colors group-hover:text-white/40 group-data-activa:text-white/40">
            {String(numero).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mt-10 text-2xl leading-snug text-marino-900 transition-colors group-hover:text-white group-data-activa:text-white">
        {servicio.nombre}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-pizarra transition-colors group-hover:text-white/70 group-data-activa:text-white/70">
        {servicio.resumen}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-marino-900 transition-colors group-hover:text-dorado-claro group-data-activa:text-dorado-claro">
        Ver servicio
        <ArrowUpRight
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-data-activa:translate-x-0.5 group-data-activa:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </EnlaceActivable>
  );
}
