import { Dato } from "@/components/legal/Dato";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { site, urlAbsoluta } from "@/config/site";

export const metadata = {
  title: "Aviso legal",
  description: `Aviso legal de la web de ${site.nombre}.`,
  alternates: { canonical: "/aviso-legal" },
  // Página necesaria pero sin interés en Google: no se indexa, pero sí se siguen sus enlaces
  robots: { index: false, follow: true },
};

/*
 * Texto base conforme al artículo 10 de la Ley 34/2002 (LSSI-CE).
 * Recomendable que lo revise un asesor antes de publicar.
 */
export default function AvisoLegal() {
  const { legal, contacto } = site;
  return (
    <>
      <CabeceraPagina migas={[{ nombre: "Aviso legal", ruta: "/aviso-legal" }]} titulo="Aviso legal" />
      <section className="py-16 md:py-20">
        <div className="contenedor">
          <div className="prosa">
            <h2>Datos del titular</h2>
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de
              comercio electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:
            </p>
            <ul>
              <li>Nombre comercial: <Dato valor={site.nombre} /></li>
              <li>Empresa: <Dato valor={site.nombreLegal} /></li>
              <li>Titular: <Dato valor={legal.titular} /></li>
              <li>NIF: <Dato valor={legal.nif} /></li>
              <li>Domicilio: <Dato valor={legal.domicilioFiscal} /></li>
              <li>Correo electrónico: <Dato valor={contacto.email} /></li>
              <li>Teléfono: <Dato valor={contacto.telefonoVisible} /></li>
              <li>Actividad: servicios de pintura, decoración y acabados.</li>
            </ul>

            <h2>Objeto</h2>
            <p>
              Este sitio web ({urlAbsoluta("/")}) informa sobre los servicios de {site.nombre} y facilita el contacto
              para solicitar presupuestos. El acceso a la web es gratuito y atribuye la condición de usuario.
            </p>

            <h2>Propiedad intelectual</h2>
            <p>
              Los textos, fotografías, logotipos y diseño de esta web pertenecen a su titular o se usan con permiso.
              No está permitida su reproducción sin autorización.
            </p>

            <h2>Responsabilidad</h2>
            <p>
              El titular trabaja para que la información de la web sea correcta y esté actualizada, pero no se hace
              responsable de errores u omisiones puntuales. Los precios y condiciones de cada trabajo se fijan en el
              presupuesto correspondiente.
            </p>

            <h2>Enlaces externos</h2>
            <p>
              La web puede incluir enlaces a sitios de terceros (por ejemplo, WhatsApp o redes sociales). El titular no
              se responsabiliza de su contenido ni de sus políticas.
            </p>

            <h2>Legislación aplicable</h2>
            <p>Este aviso legal se rige por la legislación española.</p>
          </div>
        </div>
      </section>
    </>
  );
}
