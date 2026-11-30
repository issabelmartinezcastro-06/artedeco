import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { BotonConfigurarCookies } from "@/components/legal/Analiticas";
import { site } from "@/config/site";

export const metadata = {
  title: "Política de cookies",
  description: `Información sobre el uso de cookies en la web de ${site.nombre}.`,
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
};

/*
 * Google Analytics solo se activa con la variable NEXT_PUBLIC_GA_ID y tras aceptar
 * el aviso (src/components/legal/Analiticas.jsx). Si se añaden otras herramientas
 * (píxel de Facebook, etc.), hay que listarlas aquí y en el aviso.
 */
const conAnalytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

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
            {conAnalytics ? (
              <>
                <p>
                  Esta web no usa cookies de publicidad. Solo usa cookies de análisis de Google Analytics, y únicamente si
                  las aceptas en el aviso que aparece al entrar. Si las rechazas o no eliges nada, no se instalan.
                </p>
                <ul>
                  <li>
                    <strong>_ga</strong> y <strong>_ga_*</strong> (Google Analytics, de Google Ireland Limited): sirven
                    para contar visitas y saber qué páginas y qué municipios del mapa se consultan, de forma estadística. Duran hasta 2 años.
                  </li>
                </ul>
                <p>
                  Además, la web guarda en tu navegador si has aceptado o rechazado estas cookies, para no volver a
                  preguntarte. Ese dato no sirve para identificarte ni sale de tu dispositivo.
                </p>
                <p>
                  Google puede tratar estos datos fuera del Espacio Económico Europeo, con las garantías del Marco de
                  Privacidad de Datos UE-EE. UU. Más información en la{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                    política de privacidad de Google
                  </a>
                  .
                </p>
                <h2>Cómo cambiar tu elección</h2>
                <p>
                  Puedes aceptar o retirar tu consentimiento en cualquier momento con el botón{" "}
                  <BotonConfigurarCookies className="cursor-pointer font-semibold underline underline-offset-4" /> (también
                  está en el pie de la web). Si lo retiras, borramos las cookies de Analytics. También puedes borrarlas
                  desde la configuración de tu navegador.
                </p>
              </>
            ) : (
              <p>
                Esta web no utiliza cookies de análisis, publicidad ni seguimiento. Por eso no te mostramos un aviso para
                aceptarlas.
              </p>
            )}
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
