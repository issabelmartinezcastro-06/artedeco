import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Aparecer } from "@/components/animacion/Aparecer";
import { BotonesContacto } from "@/components/contacto/BotonesContacto";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { MapaZona } from "@/components/secciones/MapaZona";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { TarjetaServicio } from "@/components/secciones/TarjetaServicio";
import { servicios } from "@/content/servicios";
import { trabajos } from "@/content/trabajos";
import { obtenerZona, zonasConPagina } from "@/content/zonas";
import { buttonVariants } from "@/components/ui/button";

// Foto de cada zona (claves de src/content/trabajos.js)
const fotoZona = { "el-ejido": "fachadaEdificio", almeria: "salonEscalera" };

export function generateStaticParams() {
  return zonasConPagina.map((z) => ({ slug: z.slug }));
}

// Las rutas conocidas se generan al compilar. Una URL inexistente espera al
// servidor para devolver un 404 real (sin "soft 404" de cara a Google).
export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const zona = obtenerZona(slug);
  if (!zona) return {};
  return {
    title: zona.tituloSeo,
    description: zona.metaDescripcion,
    alternates: { canonical: `/zonas/${zona.slug}` },
  };
}

export default async function PaginaZona({ params }) {
  const { slug } = await params;
  const zona = obtenerZona(slug);
  if (!zona) notFound();

  const foto = trabajos[fotoZona[zona.slug]] ?? trabajos.fachadaEdificio;
  const otras = zonasConPagina.filter((z) => z.slug !== zona.slug);

  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: `Pintores en ${zona.nombre}`, ruta: `/zonas/${zona.slug}` }]}
        antetitulo={zona.antetitulo}
        titulo={`Pintores en ${zona.nombre}`}
        entradilla={zona.entradilla}
      >
        <BotonesContacto tono="oscuro" />
      </CabeceraPagina>

      <section className="py-16 md:py-24">
        <div className="contenedor grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="prosa lg:col-span-7">
            {zona.intro.map((p) => (
              <p key={p} className="text-lg">
                {p}
              </p>
            ))}
            {otras.length > 0 && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {otras.map((z) => (
                  <Link key={z.slug} href={`/zonas/${z.slug}`} className={buttonVariants({ variant: "outline", size: "xl" })}>
                    {z.tipo === "provincia" ? "Servicio en toda la provincia" : `Pintores en ${z.nombre}`}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Aparecer className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden bg-niebla">
                <Image src={foto.imagen} alt={foto.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-pizarra">{foto.titulo}</figcaption>
            </figure>
          </Aparecer>
        </div>
      </section>

      {zona.mapa && (
        <section aria-labelledby="titulo-mapa" className="pb-16 md:pb-24">
          <div className="contenedor">
            <h2 id="titulo-mapa" className="text-3xl text-marino-900 md:text-4xl">
              {zona.mapa.titulo}
            </h2>
            <p className="mt-3 mb-8 max-w-prose leading-relaxed text-pizarra">{zona.mapa.texto}</p>
            <MapaZona {...zona.mapa} />
          </div>
        </section>
      )}

      <section aria-labelledby="titulo-servicios-zona" className="bg-piedra py-16 md:py-24">
        <div className="contenedor">
          <h2 id="titulo-servicios-zona" className="text-3xl text-marino-900 md:text-4xl">
            Servicios en {zona.nombre}
          </h2>
          <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s) => (
              <li key={s.slug}>
                <TarjetaServicio servicio={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SeccionCta titulo={`¿Buscas pintor en ${zona.nombre}?`} />
    </>
  );
}
