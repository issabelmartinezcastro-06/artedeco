import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Aparecer } from "@/components/animacion/Aparecer";
import { BotonesContacto } from "@/components/contacto/BotonesContacto";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { MapaZona } from "@/components/ui/mapa-zona";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { EnlaceActivable } from "@/components/secciones/EnlaceActivable";
import { IconoServicio } from "@/components/secciones/IconoServicio";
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
            <MapaZona />
          </div>
        </section>
      )}

      <section aria-labelledby="titulo-servicios-zona" className="bg-piedra py-16 md:py-24">
        <div className="contenedor grid gap-10 lg:grid-cols-12">
          <Aparecer className="lg:col-span-4">
            <p className="antetitulo">Servicios</p>
            <h2 id="titulo-servicios-zona" className="mt-4 text-3xl leading-tight text-marino-900 md:text-4xl">
              Qué hacemos en {zona.nombre}
            </h2>
          </Aparecer>
          <ul className="grid border-t border-border sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {servicios.map((s, i) => (
              <Aparecer como="li" key={s.slug} retraso={i * 0.05} className="border-b border-border">
                <EnlaceActivable
                  href={`/servicios/${s.slug}`}
                  className="group flex h-full items-center gap-4 px-3 py-5 text-marino-900 transition-colors duration-300 hover:bg-marino-900 hover:text-white data-activa:bg-marino-900 data-activa:text-white"
                >
                  <IconoServicio
                    nombre={s.icono}
                    className="size-6 shrink-0 text-dorado-oscuro transition-[color,rotate,scale] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-dorado-claro group-data-activa:-rotate-6 group-data-activa:scale-110 group-data-activa:text-dorado-claro"
                  />
                  <span className="flex-1 font-sans font-semibold leading-snug">{s.nombre}</span>
                  <ArrowRight
                    className="size-4 shrink-0 -translate-x-1 opacity-40 transition-[translate,opacity,color] duration-300 group-hover:translate-x-0 group-hover:text-dorado-claro group-hover:opacity-100 group-data-activa:translate-x-0 group-data-activa:text-dorado-claro group-data-activa:opacity-100"
                    aria-hidden="true"
                  />
                </EnlaceActivable>
              </Aparecer>
            ))}
          </ul>
        </div>
      </section>

      <SeccionCta titulo={`¿Buscas pintor en ${zona.nombre}?`} />
    </>
  );
}
