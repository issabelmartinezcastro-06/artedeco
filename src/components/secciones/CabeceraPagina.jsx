import { Migas } from "@/components/seo/Migas";

/** Cabecera de las páginas interiores: migas, antetítulo, H1 y entradilla */
export function CabeceraPagina({ migas, antetitulo, titulo, entradilla, children }) {
  return (
    <section className="sobre-oscuro relative overflow-hidden bg-marino-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/5 bg-gradient-to-br from-marino-800/60 to-transparent lg:block"
      />
      <div className="contenedor relative py-14 md:py-20">
        <Migas migas={migas} claro />
        {antetitulo && <p className="antetitulo entrada mt-10">{antetitulo}</p>}
        <h1 className="entrada mt-4 max-w-4xl text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl" style={{ "--retraso": "0.08s" }}>
          {titulo}
        </h1>
        {entradilla && (
          <p className="entrada mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg" style={{ "--retraso": "0.16s" }}>
            {entradilla}
          </p>
        )}
        {children && <div className="entrada mt-8" style={{ "--retraso": "0.24s" }}>{children}</div>}
      </div>
    </section>
  );
}
