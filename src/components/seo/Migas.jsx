import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { esquemaMigas } from "@/lib/datos-estructurados";

/**
 * Migas de pan ("Inicio › Servicios › ...") visibles + sus datos estructurados.
 * Ayudan a orientarse y a que Google entienda la jerarquía de la web.
 * migas: [{ nombre, ruta }] — la última es la página actual.
 * datos: false en copias puramente visuales (p. ej. la cabecera en negativo), para no repetir los datos estructurados.
 */
export function Migas({ migas, claro = false, datos = true }) {
  const todas = [{ nombre: "Inicio", ruta: "/" }, ...migas];
  return (
    <>
      {datos && <JsonLd datos={esquemaMigas(todas)} />}
      <nav aria-label="Migas de pan" className="text-xs">
        <ol className={`flex flex-wrap items-center gap-1.5 ${claro ? "text-white/60" : "text-pizarra"}`}>
          {todas.map((m, i) => {
            const ultima = i === todas.length - 1;
            return (
              <li key={m.ruta} className="flex items-center gap-1.5">
                {ultima ? (
                  <span aria-current="page" className={claro ? "text-white" : "text-marino-900"}>
                    {m.nombre}
                  </span>
                ) : (
                  <>
                    <Link href={m.ruta} className={claro ? "hover:text-white" : "hover:text-marino-900"}>
                      {m.nombre}
                    </Link>
                    <ChevronRight className="size-3 opacity-60" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
