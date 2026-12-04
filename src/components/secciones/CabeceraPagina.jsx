import { cloneElement, isValidElement } from "react";
import { PenduloNegativo } from "@/components/animacion/PenduloNegativo";
import { Migas } from "@/components/seo/Migas";

/**
 * Cabecera de las páginas interiores: migas, antetítulo, H1 y entradilla.
 * Un cordón con la carta de colores se balancea por delante y, a su derecha, la cabecera se ve en negativo
 * (fondo piedra, texto marino, dorado oscuro). Ver PenduloNegativo.jsx.
 */
export function CabeceraPagina({ migas, antetitulo, titulo, entradilla, children }) {
  const cara = (negativa) => {
    // Los botones de contacto llevan su propio tono: en la cara en negativo, el de fondo claro
    const acciones =
      negativa && isValidElement(children) && children.props.tono === "oscuro" ? cloneElement(children, { tono: "claro" }) : children;
    const Titulo = negativa ? "p" : "h1";
    return (
      <section className={`relative h-full overflow-hidden ${negativa ? "bg-piedra text-marino-900" : "sobre-oscuro bg-marino-900 text-white"}`}>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 border-l bg-gradient-to-br to-transparent lg:block ${
            negativa ? "border-marino-900/5 from-niebla/80" : "border-white/5 from-marino-800/60"
          }`}
        />
        <div className="contenedor relative py-14 md:py-20">
          <Migas migas={migas} claro={!negativa} datos={!negativa} />
          {antetitulo && <p className="antetitulo entrada mt-10">{antetitulo}</p>}
          <Titulo
            data-pendulo-titulo={negativa ? undefined : ""}
            className="entrada mt-4 max-w-4xl font-heading text-[2.6rem] leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl"
            style={{ "--retraso": "0.08s" }}
          >
            {titulo}
          </Titulo>
          {entradilla && (
            <p
              className={`entrada mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${negativa ? "text-pizarra" : "text-white/75"}`}
              style={{ "--retraso": "0.16s" }}
            >
              {entradilla}
            </p>
          )}
          {acciones && (
            <div className="entrada mt-8" style={{ "--retraso": "0.24s" }}>
              {acciones}
            </div>
          )}
        </div>
      </section>
    );
  };

  return <PenduloNegativo base={cara(false)} negativo={cara(true)} />;
}
