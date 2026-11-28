import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { site } from "@/config/site";

export const metadata = {
  title: "Política de cookies",
  description: `Información sobre el uso de cookies en la web de ${site.nombre}.`,
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
};

/*
 * IMPORTANTE: si en el futuro se añaden analíticas (Google Analytics, píxel de
 * Facebook, etc.), habrá que actualizar esta página y añadir un aviso de
 * consentimiento de cookies antes de activarlas.
 */
export default function Cookies() {
  return (
    <>
      <CabeceraPagina migas={[{ nombre: "Cookies", ruta: "/cookies" }]} titulo="Política de cookies" />
      <section className="py-16 md:py-20">
        <div className="contenedor">
          <div className="prosa">
            <h2>¿Qué son las cookies?</h2>
            <p>
              Son pequeños archivos que algunas webs guardan en tu navegador para recordar información sobre tu visita.
            </p>
            <h2>Cookies que usa esta web</h2>
            <p>
              Esta web no utiliza cookies de análisis, publicidad ni seguimiento. Por eso no te mostramos un aviso para
              aceptarlas.
            </p>
            <p>
              Las fuentes tipográficas se sirven desde esta misma web, sin conexiones a servicios externos al cargar la
              página.
            </p>
            <h2>Enlaces a otros servicios</h2>
            <p>
              Si pulsas en los enlaces de WhatsApp o Facebook, saldrás de esta web y esos servicios podrán usar sus
              propias cookies, según sus políticas.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
