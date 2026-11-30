import Link from "next/link";
import { Logotipo } from "@/components/marca/Logotipo";
import { BotonConfigurarCookies } from "@/components/legal/Analiticas";
import { enlaceTelefono, enlaceWhatsApp, site } from "@/config/site";
import { servicios } from "@/content/servicios";
import { zonas } from "@/content/zonas";

export function Pie() {
  const { contacto, redes } = site;
  const telefono = enlaceTelefono();
  const whatsapp = enlaceWhatsApp();

  return (
    <footer className="sobre-oscuro bg-marino-950 pb-20 text-white/70 md:pb-0">
      <div className="contenedor grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Logotipo claro />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.lema}.</p>
          <p className="mt-6 text-sm">{site.cobertura}.</p>
        </div>

        <nav aria-label="Servicios" className="md:col-span-3">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-dorado-claro uppercase">
            Servicios
          </p>
          <ul className="space-y-2.5 text-sm">
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="transition-colors hover:text-white">
                  {s.nombreCorto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Empresa" className="md:col-span-2">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-dorado-claro uppercase">
            Empresa
          </p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/trabajos" className="hover:text-white">Trabajos realizados</Link></li>
            <li><Link href="/sobre-nosotros" className="hover:text-white">Sobre nosotros</Link></li>
            {zonas.filter((z) => z.pagina).map((z) => (
              <li key={z.slug}>
                <Link href={`/zonas/${z.slug}`} className="hover:text-white">
                  {z.tipo === "provincia" ? `Provincia de ${z.nombre}` : `Pintores en ${z.nombre}`}
                </Link>
              </li>
            ))}
            <li><Link href="/presupuesto" className="hover:text-white">Presupuesto</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-dorado-claro uppercase">
            Contacto
          </p>
          <ul className="space-y-2.5 text-sm">
            {telefono && (
              <li>
                <a href={telefono} className="hover:text-white">Tel. {contacto.telefonoVisible}</a>
              </li>
            )}
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp
                </a>
              </li>
            )}
            {contacto.email && (
              <li>
                <a href={`mailto:${contacto.email}`} className="break-all hover:text-white">{contacto.email}</a>
              </li>
            )}
            {contacto.horario && <li>{contacto.horario}</li>}
            {redes.facebook && (
              <li>
                <a href={redes.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Facebook
                </a>
              </li>
            )}
            {redes.instagram && (
              <li>
                <a href={redes.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="contenedor flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          {/* Dato legal real (brief): la empresa sigue registrada como Pinturas Juanra */}
          <p>
            {site.nombre} es una marca comercial de {site.nombreLegal}.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/aviso-legal" className="hover:text-white">Aviso legal</Link></li>
            <li><Link href="/privacidad" className="hover:text-white">Privacidad</Link></li>
            <li><Link href="/cookies" className="hover:text-white">Cookies</Link></li>
            <li><BotonConfigurarCookies className="cursor-pointer hover:text-white" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
