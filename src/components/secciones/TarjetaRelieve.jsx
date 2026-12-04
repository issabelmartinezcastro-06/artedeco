import { cn } from "@/lib/utils";

/**
 * Tarjeta informativa (sin enlace) con el mismo gesto que las de servicios:
 * al pasar el ratón se oscurece, se levanta con sombra y dibuja un filete dorado arriba.
 * Va dentro de un <li> con "relative hover:z-10" para que la sombra quede por encima de las vecinas.
 * Para los textos usa group-hover: (p. ej. group-hover:text-white).
 */
export function TarjetaRelieve({ children, className }) {
  return (
    <div
      className={cn(
        "group relative h-full overflow-hidden bg-white p-7 transition-[background-color,box-shadow] duration-500 hover:bg-marino-900 hover:shadow-[0_0_40px_6px_rgb(10_20_32/0.45),0_26px_40px_-14px_rgb(10_20_32/0.55)] md:p-8",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-dorado transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
      />
      {children}
    </div>
  );
}
