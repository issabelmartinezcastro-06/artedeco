import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconoServicio } from "./IconoServicio";

export function TarjetaServicio({ servicio, numero, conSombra = false }) {
  return (
    <Link
      href={`/servicios/${servicio.slug}`}
      // z-10 al pasar el ratón: la sombra se dibuja por encima de las tarjetas vecinas y esta parece levantarse
      className={cn(
        "group relative flex h-full flex-col bg-white p-7 transition-colors duration-300 hover:bg-marino-900 md:p-8",
        conSombra &&
          "transition-[background-color,box-shadow] hover:z-10 hover:shadow-[0_0_40px_6px_rgb(10_20_32/0.45),0_26px_40px_-14px_rgb(10_20_32/0.55)]"
      )}
    >
      <div className="flex items-start justify-between">
        <IconoServicio
          nombre={servicio.icono}
          className="size-8 text-dorado-oscuro transition-colors group-hover:text-dorado-claro"
        />
        {numero && (
          <span className="font-heading text-lg text-pizarra/60 transition-colors group-hover:text-white/40">
            {String(numero).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mt-10 text-2xl leading-snug text-marino-900 transition-colors group-hover:text-white">
        {servicio.nombre}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-pizarra transition-colors group-hover:text-white/70">
        {servicio.resumen}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-marino-900 transition-colors group-hover:text-dorado-claro">
        Ver servicio
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
