import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EnlaceActivable } from "./EnlaceActivable";
import { IconoServicio } from "./IconoServicio";
import { claseTarjeta, LineaDorada } from "./TarjetaRelieve";

export function TarjetaServicio({ servicio, numero }) {
  return (
    <EnlaceActivable href={`/servicios/${servicio.slug}`} className={cn(claseTarjeta, "flex flex-col")}>
      <LineaDorada />
      <div className="flex items-start justify-between">
        <IconoServicio
          nombre={servicio.icono}
          className="size-8 text-dorado-oscuro transition-[color,rotate,scale] duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-dorado-claro group-data-activa:-rotate-6 group-data-activa:scale-110 group-data-activa:text-dorado-claro"
        />
        {numero && (
          <span className="font-heading text-lg text-pizarra/60 transition-colors duration-500 group-hover:text-dorado-claro group-data-activa:text-dorado-claro">
            {String(numero).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mt-10 text-2xl leading-snug text-marino-900 transition-[color,translate] duration-500 group-hover:translate-x-1 group-hover:text-white group-data-activa:translate-x-1 group-data-activa:text-white">
        {servicio.nombre}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-pizarra transition-colors duration-500 group-hover:text-white/70 group-data-activa:text-white/70">
        {servicio.resumen}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-marino-900 transition-colors duration-500 group-hover:text-dorado-claro group-data-activa:text-dorado-claro">
        Ver servicio
        <ArrowUpRight
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-data-activa:translate-x-0.5 group-data-activa:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </EnlaceActivable>
  );
}
