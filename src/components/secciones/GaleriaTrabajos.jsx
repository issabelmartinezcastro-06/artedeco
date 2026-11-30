"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ContainerScroll, ContainerSticky, GalleryCol, GalleryContainer } from "@/components/ui/animated-gallery";
import { cn } from "@/lib/utils";

/**
 * Trabajos en la galería animada, con filtros por categoría. Cada foto lleva su título
 * (y la descripción al pasar el ratón) y al pulsarla se abre en grande.
 *  - Con muchas fotos: se enderezan y las columnas suben al bajar por la página.
 *  - Con pocas: salen más grandes y se levantan hasta quedar de frente.
 * En móvil se usa el scroll normal del teléfono, que es lo más fluido.
 * Con "reducir movimiento" activado se muestra sin animaciones.
 */

// Velocidad de la animación
const TRAMO_ENDEREZAR = 0.55; // parte de una pantalla de scroll que tarda en enderezarse
const VELOCIDAD = 1.5; // píxeles que suben las fotos por cada píxel de scroll
const DESFASE = 120; // la columna central empieza más arriba, como en el diseño original
const MINIMO_PARA_RECORRIDO = 8; // con menos fotos no hay recorrido: solo se levantan

const MOVIL = "(max-width: 639px)";
const suscribirMovil = (avisar) => {
  const consulta = window.matchMedia(MOVIL);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
};
const useEsMovil = () =>
  useSyncExternalStore(
    suscribirMovil,
    () => window.matchMedia(MOVIL).matches,
    () => false,
  );

// Hueco bajo la última foto para que la barra flotante no la tape
const HUECO_FINAL = 108;

// Proporción de cada tarjeta: la de la foto, sin dejar que quede ni muy alta ni muy apaisada.
// Los "antes y después" (cuadrados o 4:3) quedan sin recortar.
const proporcion = ({ imagen }) => Math.min(1.5, Math.max(0.75, imagen.width / imagen.height));

/** Reparte las fotos poniendo cada una en la columna más corta, para que acaben parejas */
function repartir(trabajos, numero) {
  const columnas = Array.from({ length: numero }, () => ({ alto: 0, fotos: [] }));
  trabajos.forEach((t, indice) => {
    const corta = columnas.reduce((a, b) => (b.alto < a.alto ? b : a));
    corta.fotos.push({ ...t, indice });
    corta.alto += 1 / proporcion(t);
  });
  return columnas.map((c) => c.fotos);
}

function Tarjeta({ trabajo, alAbrir, alEnfocar }) {
  return (
    <button
      type="button"
      onClick={() => alAbrir(trabajo.indice)}
      onFocus={alEnfocar}
      className="group relative block w-full overflow-hidden rounded-md bg-marino-800 text-left shadow-lg ring-1 ring-white/10 transition-shadow hover:ring-dorado/70"
      style={{ aspectRatio: proporcion(trabajo) }}
      aria-label={`Ampliar: ${trabajo.titulo}`}
    >
      <Image
        src={trabajo.imagen}
        alt={trabajo.alt}
        fill
        placeholder="blur"
        loading={trabajo.indice < 6 ? "eager" : "lazy"}
        sizes="(min-width: 640px) 33vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-marino-950/90 via-marino-950/55 to-transparent p-2.5 pt-10 text-white sm:p-4 sm:pt-14">
        <span className="block font-heading text-base leading-tight sm:text-xl">{trabajo.titulo}</span>
        {/* La descripción completa aparece al pasar el ratón o al enfocar (en móvil se ve al ampliar) */}
        <span
          aria-hidden="true"
          className="hidden max-h-0 overflow-hidden text-xs leading-relaxed text-white/80 opacity-0 transition-all duration-300 group-hover:mt-1.5 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:mt-1.5 group-focus-visible:max-h-24 group-focus-visible:opacity-100 sm:block"
        >
          {trabajo.alt}
        </span>
      </span>
    </button>
  );
}

function Animada({ columnas, alAbrir, hueco }) {
  const bloque = useRef(null);
  const pantalla = useRef(null);
  const refs = useRef([]);
  const [medidas, setMedidas] = useState({ vista: 800, altos: [] });

  // Se mide la pantalla y cada columna para que el recorrido acabe justo en la última foto
  useEffect(() => {
    const medir = () =>
      setMedidas({
        vista: pantalla.current?.offsetHeight ?? 800,
        altos: refs.current.slice(0, columnas.length).map((c) => c?.offsetHeight ?? 0),
      });
    const observador = new ResizeObserver(medir);
    observador.observe(pantalla.current);
    refs.current.slice(0, columnas.length).forEach((c) => c && observador.observe(c));
    return () => observador.disconnect();
  }, [columnas.length]);

  const { vista, altos } = medidas;
  const final = (i) => -Math.max(0, (altos[i] ?? 0) - vista + hueco);
  const recorrido = Math.max(1, ...columnas.map((_, i) => -final(i)));
  const enderezar = vista * TRAMO_ENDEREZAR;
  const total = enderezar + recorrido / VELOCIDAD;
  const fin = enderezar / total;

  // Con el teclado, la página se mueve hasta que la foto enfocada quede a la vista
  const mostrar = (evento) => {
    const foto = evento.currentTarget;
    if (!foto.matches(":focus-visible")) return;
    const avance = Math.min(1, Math.max(0, (foto.offsetTop - vista * 0.25) / recorrido));
    const inicio = bloque.current.getBoundingClientRect().top + window.scrollY - pantalla.current.offsetTop;
    const cabecera = parseFloat(getComputedStyle(pantalla.current).top) || 0;
    window.scrollTo({ top: inicio - cabecera + enderezar + (avance * recorrido) / VELOCIDAD, behavior: "instant" });
  };

  return (
    <ContainerScroll ref={bloque} style={{ height: altos.length ? vista + total : "250svh" }}>
      <div
        ref={pantalla}
        className="sticky top-16 h-[calc(100svh-4rem)] md:top-20 md:h-[calc(100svh-5rem)]"
      >
        <ContainerSticky className="!static h-full">
          <GalleryContainer fin={fin} inclinacion={62} escala={1.03} className="grid-cols-2 items-start px-3 sm:grid-cols-3 sm:px-6">
            {columnas.map((fotos, i) => {
              const centro = columnas.length === 3 && i === 1;
              return (
                <GalleryCol
                  key={`${columnas.length}-${i}`}
                  ref={(nodo) => {
                    refs.current[i] = nodo;
                  }}
                  tramo={[fin * 0.6, 1]}
                  yRange={[centro ? -DESFASE : 0, Math.min(final(i), centro ? -DESFASE : 0)]}
                >
                  {fotos.map((t) => (
                    <Tarjeta key={t.clave} trabajo={t} alAbrir={alAbrir} alEnfocar={mostrar} />
                  ))}
                </GalleryCol>
              );
            })}
          </GalleryContainer>
        </ContainerSticky>
      </div>
    </ContainerScroll>
  );
}

/** Las columnas, quietas */
function Columnas({ columnas, alAbrir }) {
  return columnas.map((fotos, i) => (
    <div key={i} className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3">
      {fotos.map((t) => (
        <Tarjeta key={t.clave} trabajo={t} alAbrir={alAbrir} />
      ))}
    </div>
  ));
}

// Cuantas menos columnas, más estrecha la rejilla para que las fotos no salgan gigantes
const ANCHO_REJILLA = { 1: "max-w-lg", 2: "max-w-4xl", 3: "max-w-6xl" };

/** Pocas fotos: se levantan en 3D hasta quedar de frente */
function Levantada({ columnas, alAbrir }) {
  return (
    <div className="px-3 pt-4 pb-28 sm:px-6" style={{ perspective: "1000px", perspectiveOrigin: "center top" }}>
      <motion.div
        className={cn("mx-auto flex items-start gap-2 sm:gap-3", ANCHO_REJILLA[columnas.length])}
        style={{ transformOrigin: "50% 0%" }}
        initial={{ rotateX: 55, scale: 1.04 }}
        animate={{ rotateX: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Columnas columnas={columnas} alAbrir={alAbrir} />
      </motion.div>
    </div>
  );
}

/**
 * Móvil: scroll normal del teléfono (el más fluido) y una entrada corta en cada foto.
 * Nada se mueve con código mientras se arrastra el dedo.
 */
function Fluida({ columnas, alAbrir }) {
  return (
    <div className="flex items-start gap-2 px-3 pt-4 pb-40">
      {columnas.map((fotos, i) => (
        <div key={i} className="flex min-w-0 flex-1 flex-col gap-2">
          {fotos.map((t) => (
            <motion.div
              key={t.clave}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              // Empieza un poco antes de asomar, para que no se vea el hueco al bajar deprisa
              viewport={{ once: true, margin: "0px 0px 15% 0px" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Tarjeta trabajo={t} alAbrir={alAbrir} />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Barra de filtros flotante: fija abajo y visible solo mientras la galería está en pantalla */
function Filtros({ categorias, activo, alElegir, visible }) {
  const lista = useRef(null);

  // En móvil la barra se desliza: el filtro elegido se mantiene a la vista
  useEffect(() => {
    const caja = lista.current;
    const boton = caja?.querySelector('[aria-pressed="true"]');
    if (!boton) return;
    caja.scrollTo({ left: boton.offsetLeft - (caja.clientWidth - boton.offsetWidth) / 2, behavior: "smooth" });
  }, [activo]);

  return (
    // En móvil queda por encima de la barra de Llamar y WhatsApp
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-30 flex justify-center px-3 md:bottom-6">
      <div
        inert={!visible}
        className={cn(
          "max-w-full overflow-hidden rounded-full border border-dorado/40 bg-marino-950/95 shadow-[0_12px_32px_rgb(0_0_0_/_0.45)] sm:bg-marino-950/85 sm:backdrop-blur-md",
          "transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
          visible ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <div
          ref={lista}
          role="group"
          aria-label="Filtrar trabajos"
          className="relative flex items-center gap-1 overflow-x-auto p-1.5 [scrollbar-width:none]"
        >
          {categorias.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={activo === c.id}
              onClick={() => alElegir(c.id)}
              className={cn(
                "relative h-10 shrink-0 rounded-full px-3.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-offset-[-2px]",
                activo === c.id ? "text-marino-950" : "text-white/80 hover:bg-white/10 hover:text-white",
              )}
            >
              {/* La pastilla dorada se desliza de un filtro a otro */}
              {activo === c.id && (
                <motion.span
                  layoutId="filtro-activo"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-dorado"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">{c.nombre}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** true mientras la galería ocupa la pantalla por la zona donde flota la barra */
function useEnPantalla(ref) {
  const [dentro, setDentro] = useState(false);
  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => setDentro(entrada.isIntersecting), {
      // Aparece cuando la galería asoma por abajo y se va cuando su final pasa de la mitad de la pantalla
      rootMargin: "-50% 0px -140px 0px",
    });
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, [ref]);
  return dentro;
}

export function GaleriaTrabajos({ trabajos, categorias }) {
  const [filtro, setFiltro] = useState("todos");
  const [indice, setIndice] = useState(null);
  const galeria = useRef(null);
  const enPantalla = useEnPantalla(galeria);
  const dialogo = useRef(null);
  const reducir = useReducedMotion();
  const esMovil = useEsMovil();
  const visibles = filtro === "todos" ? trabajos : trabajos.filter((t) => t.categoria === filtro);
  const columnas = repartir(visibles, Math.min(visibles.length, esMovil ? 2 : 3));
  const actual = indice != null ? visibles[indice] : null;
  const mover = (paso) => setIndice((i) => (i + paso + visibles.length) % visibles.length);

  // Solo se muestran las categorías que tienen fotos
  const conFotos = categorias.filter((c) => c.id === "todos" || trabajos.some((t) => t.categoria === c.id));

  const elegir = (id) => {
    setIndice(null);
    setFiltro(id);
    // Cualquier toque en un filtro (también en el que ya está elegido) sube al principio del hero
    window.scrollTo({ top: 0, behavior: reducir ? "instant" : "smooth" });
  };

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (actual && !d.open) d.showModal();
    if (!actual && d.open) d.close();
  }, [actual]);

  useEffect(() => {
    if (indice == null) return;
    const total = visibles.length;
    const alTeclear = (e) => {
      if (e.key === "ArrowRight") setIndice((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setIndice((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [indice, visibles.length]);

  return (
    <>
      <Filtros categorias={conFotos} activo={filtro} alElegir={elegir} visible={enPantalla && indice == null} />

      <div ref={galeria}>
      {reducir ? (
        <div className={cn("mx-auto flex items-start gap-2 px-3 pt-4 pb-28", ANCHO_REJILLA[columnas.length])}>
          <Columnas columnas={columnas} alAbrir={setIndice} />
        </div>
      ) : (
        // Al cambiar de filtro, lo anterior se desvanece y lo nuevo entra desenfocado
        // (en móvil sin desenfoque y más rápido: el desenfoque da tirones)
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filtro}
            initial={esMovil ? { opacity: 0 } : { opacity: 0, filter: "blur(10px)" }}
            animate={esMovil ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
            exit={{
              opacity: 0,
              ...(!esMovil && { filter: "blur(8px)" }),
              transition: { duration: esMovil ? 0.12 : 0.22, ease: "easeIn" },
            }}
            transition={{ duration: esMovil ? 0.2 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {esMovil ? (
              <Fluida columnas={columnas} alAbrir={setIndice} />
            ) : visibles.length >= MINIMO_PARA_RECORRIDO ? (
              <Animada columnas={columnas} alAbrir={setIndice} hueco={HUECO_FINAL} />
            ) : (
              <Levantada columnas={columnas} alAbrir={setIndice} />
            )}
          </motion.div>
        </AnimatePresence>
      )}
      </div>

      {/* Vista ampliada: <dialog> nativo, se cierra con Escape y devuelve el foco */}
      <dialog
        ref={dialogo}
        onClose={() => setIndice(null)}
        onClick={(e) => e.target === dialogo.current && setIndice(null)}
        className="m-auto max-h-[92vh] w-[min(1100px,94vw)] bg-transparent p-0 backdrop:bg-marino-950/90"
        aria-label={actual?.titulo}
      >
        {actual && (
          <figure className="relative">
            <Image src={actual.imagen} alt={actual.alt} sizes="94vw" className="mx-auto h-auto max-h-[76vh] w-auto object-contain" />
            <figcaption className="mt-3 text-center">
              <span className="block font-heading text-2xl text-white">{actual.titulo}</span>
              <span className="mt-1 block text-sm text-white/75">{actual.alt}</span>
            </figcaption>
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
                  onClick={() => mover(-1)}
                  className="absolute top-1/2 left-2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-marino-950/70 text-white"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => mover(1)}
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
    </>
  );
}
