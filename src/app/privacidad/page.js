import { Dato } from "@/components/legal/Dato";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { site } from "@/config/site";

export const metadata = {
  title: "Política de privacidad",
  description: `Cómo trata ${site.nombre} los datos personales de quienes contactan a través de la web.`,
  alternates: { canonical: "/privacidad" },
  robots: { index: false, follow: true },
};

/*
 * Texto base conforme al RGPD (Reglamento UE 2016/679) y la LOPDGDD (Ley Orgánica 3/2018).
 * Recomendable que lo revise un asesor antes de publicar.
 */
const conAnalytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export default function Privacidad() {
  const { legal, contacto } = site;
  return (
    <>
      <CabeceraPagina migas={[{ nombre: "Privacidad", ruta: "/privacidad" }]} titulo="Política de privacidad" />
      <section className="py-16 md:py-20">
        <div className="contenedor">
          <div className="prosa">
            <h2>Responsable del tratamiento</h2>
            <ul>
              <li>Responsable: <Dato valor={legal.titular} /> ({site.nombreLegal})</li>
              <li>NIF: <Dato valor={legal.nif} /></li>
              <li>Domicilio: <Dato valor={legal.domicilioFiscal} /></li>
              <li>Correo de contacto: <Dato valor={contacto.email} /></li>
            </ul>

            <h2>Qué datos tratamos y para qué</h2>
            <p>
              Cuando envías el formulario de presupuesto, tus datos (nombre, teléfono, correo si lo indicas, localidad,
              tipo de trabajo y mensaje) nos llegan por correo electrónico a través de Web3Forms, un servicio que actúa
              como encargado del tratamiento. Esta web no guarda los datos en ninguna base de datos propia, pero
              Web3Forms conserva una copia de cada mensaje en sus servidores durante el plazo que fijamos en nuestra
              cuenta (como máximo, tres años).
            </p>
            <p>
              Si nos escribes por WhatsApp, por correo o por teléfono, trataremos los datos que nos facilites (nombre,
              teléfono, localidad y descripción del trabajo) con la única finalidad de responder a tu consulta y, en su
              caso, preparar y gestionar tu presupuesto.
            </p>
            {conAnalytics && (
              <p>
                Si aceptas las cookies de análisis, Google Analytics recoge datos de navegación (páginas visitadas, tipo de
                dispositivo, ciudad aproximada, si pulsas WhatsApp, teléfono o el formulario y qué zonas y municipios
                consultas en el mapa) para elaborar estadísticas
                de uso de la web. No recoge tu nombre, teléfono ni el contenido de tus mensajes. Más detalles en la{" "}
                <a href="/cookies">política de cookies</a>.
              </p>
            )}

            <h2>Base legal</h2>
            <p>
              El consentimiento que das al contactarnos (y, para las estadísticas, al aceptar las cookies de análisis)
              y, si contratas un trabajo, la ejecución de ese contrato o de las medidas previas que nos pidas.
            </p>

            <h2>Cuánto tiempo conservamos los datos</h2>
            <p>
              Mientras sea necesario para atender tu solicitud y, si se realiza un trabajo, durante los plazos que exige
              la ley (por ejemplo, la normativa fiscal). La copia que guarda Web3Forms se borra al terminar el plazo
              configurado en su panel o antes, si nos pides que la eliminemos.
            </p>

            <h2>Con quién se comparten</h2>
            <p>
              No cedemos tus datos a terceros, salvo obligación legal. Para recibir el formulario usamos Web3Forms
              (
              <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad de Web3Forms</a>
              ). Si usas WhatsApp, ese servicio se rige por sus propias condiciones y política de privacidad.
            </p>
            {conAnalytics && (
              <p>
                Si aceptas las cookies de análisis, los datos de navegación los trata Google Ireland Limited como encargado
                del tratamiento. Google puede tratarlos fuera del Espacio Económico Europeo con las garantías del Marco de
                Privacidad de Datos UE-EE. UU. (
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad de Google</a>
                ).
              </p>
            )}

            <h2>Tus derechos</h2>
            <p>
              Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de
              tus datos escribiendo a <Dato valor={contacto.email} />. También puedes presentar una reclamación ante la
              Agencia Española de Protección de Datos (
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
