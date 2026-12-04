import { cn } from "@/lib/utils";
import { Activable } from "./Activable";

/**
 * Aspecto común de todas las tarjetas de la web (servicios, valores…):
 * al pasar el ratón (o al llegar al centro de la pantalla en móvil) se vuelven
 * azul marino, se levantan con una sombra y se pinta una línea dorada arriba.
 * Los textos de dentro usan `group-hover:` y `group-data-activa:` para cambiar de color.
 */
export const claseTarjeta =
  "group relative h-full overflow-hidden bg-white p-7 transition-[background-color,box-shadow] duration-500 md:p-8 " +
  "hover:z-10 hover:bg-marino-900 hover:shadow-[0_0_40px_6px_rgb(10_20_32/0.45),0_26px_40px_-14px_rgb(10_20_32/0.55)] " +
  "data-activa:z-10 data-activa:bg-marino-900 data-activa:shadow-[0_0_40px_6px_rgb(10_20_32/0.45),0_26px_40px_-14px_rgb(10_20_32/0.55)]";

/** Línea dorada que se dibuja de izquierda a derecha en el borde superior. */
export function LineaDorada() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-dorado transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 group-data-activa:scale-x-100"
    />
  );
}

export function TarjetaRelieve({ children, className }) {
  return (
    <Activable className={cn(claseTarjeta, className)}>
      <LineaDorada />
      {children}
    </Activable>
  );
}
