"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Galería de trabajos con filtro por categoría y vista ampliada.
 * La vista ampliada usa <dialog> nativo: accesible con teclado, cierra con Escape
 * y devuelve el foco al elemento que la abrió.
 */
export function Galeria({ trabajos, categorias }) {
  const [filtro, setFiltro] = useState("todos");
  const [indice, setIndice] = useState(null);
  const dialogo = useRef(null);

  const visibles = filtro === "todos" ? trabajos : trabajos.filter((t) => t.categoria === filtro);
  const actual = indice != null ? visibles[indice] : null;

  // Solo mostramos categorías que tienen fotos
  const conFotos = categorias.filter(
    (c) => c.id === "todos" || trabajos.some((t) => t.categoria === c.id)
  );

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (actual && !d.open) d.showModal();
    if (!actual && d.open) d.close();
  }, [actual]);

  useEffect(() => {
    if (indice == null) return;
    const alTeclear = (e) => {
      if (e.key === "ArrowRight") setIndice((i) => (i + 1) % visibles.length);
      if (e.key === "ArrowLeft") setIndice((i) => (i - 1 + visibles.length) % visibles.length);
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [indice, visibles.length]);

  return (
    <div>
      <div role="group" aria-label="Filtrar trabajos" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {conFotos.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filtro === c.id}
            onClick={() => setFiltro(c.id)}
            className={cn(
              "h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
              filtro === c.id
                ? "border-marino-900 bg-marino-900 text-white"
                : "border-border bg-white text-pizarra hover:border-marino-900 hover:text-marino-900"
            )}
          >
            {c.nombre}
          </button>
        ))}
      </div>

      <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visibles.map((t, i) => (
          <li key={t.clave} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndice(i)}
              className="group relative block w-full overflow-hidden bg-niebla text-left"
              aria-label={`Ampliar: ${t.titulo}`}
            >
              <Image
                src={t.imagen}
                alt={t.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-marino-950/80 to-transparent p-4 pt-12 text-sm font-medium text-white opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                {t.titulo}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        onClose={() => setIndice(null)}
        onClick={(e) => e.target === dialogo.current && setIndice(null)}
        className="m-auto max-h-[92vh] w-[min(1100px,94vw)] bg-transparent p-0 backdrop:bg-marino-950/90"
        aria-label={actual?.titulo}
      >
        {actual && (
          <figure className="relative">
            <Image
              src={actual.imagen}
              alt={actual.alt}
              sizes="94vw"
              className="mx-auto h-auto max-h-[80vh] w-auto object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/80">{actual.titulo}</figcaption>
            <button
              type="button"
              onClick={() => setIndice(null)}
              className="absolute top-2 right-2 inline-flex size-11 items-center justify-center rounded-full bg-marino-950/70 text-white"
              aria-label="Cerrar"
            >
              <X className="size-5" />
            </button>
            {visibles.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIndice((i) => (i - 1 + visibles.length) % visibles.length)}
                  className="absolute top-1/2 left-2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-marino-950/70 text-white"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndice((i) => (i + 1) % visibles.length)}
                  className="absolute top-1/2 right-2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-marino-950/70 text-white"
                  aria-label="Foto siguiente"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
