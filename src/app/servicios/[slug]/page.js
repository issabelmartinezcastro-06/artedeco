import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Aparecer } from "@/components/animacion/Aparecer";
import { BotonesContacto } from "@/components/contacto/BotonesContacto";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { TarjetaRelieve } from "@/components/secciones/TarjetaRelieve";
import { TarjetaServicio } from "@/components/secciones/TarjetaServicio";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { obtenerServicio, servicios } from "@/content/servicios";
import { fotosDe } from "@/content/trabajos";
import { esquemaServicio } from "@/lib/datos-estructurados";

// Se generan todas las páginas de servicio al compilar (HTML estático: rápido y fácil de leer para Google)
export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

// Las rutas conocidas se generan al compilar. Una URL inexistente espera al
// servidor para devolver un 404 real (sin "soft 404" de cara a Google).
export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) return {};
  const foto = fotosDe(servicio.fotos)[0];
  return {
    title: servicio.tituloSeo,
    description: servicio.metaDescripcion,
    alternates: { canonical: `/servicios/${servicio.slug}` },
    // Sin foto propia no se define openGraph: así hereda la imagen general (app/opengraph-image.png).
    // Si se define, hay que repetir los datos comunes porque sustituye al del layout.
    ...(foto && {
      openGraph: {
        type: "website",
        locale: "es_ES",
        siteName: site.nombre,
        images: [{ url: foto.imagen.src, alt: foto.alt }],
      },
    }),
  };
}

export default async function PaginaServicio({ params }) {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) notFound();

  const fotos = fotosDe(servicio.fotos);
  const relacionados = servicio.relacionados.map(obtenerServicio).filter(Boolean);
  const mensaje = `Hola, me gustaría pedir presupuesto para: ${servicio.nombre.toLowerCase()}.`;

  return (
    <>
      <JsonLd datos={esquemaServicio(servicio)} />
      <CabeceraPagina
        migas={[
          { nombre: "Servicios", ruta: "/servicios" },
          { nombre: servicio.nombreCorto, ruta: `/servicios/${servicio.slug}` },
        ]}
        antetitulo="Servicio · El Ejido y provincia de Almería"
        titulo={servicio.nombre}
        entradilla={servicio.resumen}
      >
        <BotonesContacto tono="oscuro" mensaje={mensaje} />
      </CabeceraPagina>

      <section className="py-16 md:py-24">
        <div className="contenedor grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="prosa">
              {servicio.intro.map((p) => (
                <p key={p} className="text-lg first:text-marino-900">
                  {p}
                </p>
              ))}
            </div>

            <h2 className="mt-14 text-3xl text-marino-900 md:text-4xl">Qué incluye</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {servicio.incluye.map((item, i) => (
                <Aparecer
                  como="li"
                  key={item}
                  retraso={i * 0.04}
                  className="group flex gap-3 border-b border-border pb-3 text-[0.95rem] text-pizarra transition-colors hover:border-dorado hover:text-marino-900"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-dorado-oscuro transition-transform duration-300 group-hover:scale-125"
                    aria-hidden="true"
                  />
                  {item}
                </Aparecer>
              ))}
            </ul>

            <h2 className="mt-14 text-3xl text-marino-900 md:text-4xl">Cuándo conviene</h2>
            <ul className="prosa mt-6">
              {servicio.senales.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {fotos.length > 0 ? (
                <div className="grid gap-3">
                  {fotos.slice(0, 2).map((f, i) => (
                    <figure key={f.titulo} className="group">
                      <div className="relative overflow-hidden bg-niebla">
                        <Image
                          src={f.imagen}
                          alt={f.alt}
                          placeholder="blur"
                          preload={i === 0}
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="h-auto max-h-[70vh] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                        />
                      </div>
                      <figcaption className="mt-2 text-xs text-pizarra">{f.titulo}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="bg-piedra p-8">
                  <p className="font-heading text-2xl text-marino-900">Cada superficie es distinta</p>
                  <p className="mt-3 text-sm text-pizarra">
                    Antes de presupuestar, vemos el estado real de la superficie para proponerte la solución
                    adecuada.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="titulo-proceso" className="bg-piedra py-16 md:py-24">
        <div className="contenedor">
          <p className="antetitulo">Paso a paso</p>
          <h2 id="titulo-proceso" className="mt-4 text-3xl text-marino-900 md:text-4xl">
            Cómo lo hacemos
          </h2>
          <ol className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {servicio.proceso.map((p, i) => (
              <Aparecer como="li" key={p.titulo} retraso={i * 0.08} className="relative hover:z-10">
                <TarjetaRelieve className="md:p-7">
                  <span className="inline-block font-heading text-4xl text-dorado transition-[color,scale] duration-500 group-hover:scale-110 group-hover:text-dorado-claro">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-sans text-base font-semibold text-marino-900 transition-colors duration-500 group-hover:text-white">
                    {p.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pizarra transition-colors duration-500 group-hover:text-white/70">
                    {p.texto}
                  </p>
                </TarjetaRelieve>
              </Aparecer>
            ))}
          </ol>
        </div>
      </section>

      {servicio.preguntas.length > 0 && (
        <section aria-labelledby="titulo-preguntas" className="py-16 md:py-24">
          <div className="contenedor max-w-3xl">
            <p className="antetitulo">Dudas frecuentes</p>
            <h2 id="titulo-preguntas" className="mt-4 text-3xl text-marino-900 md:text-4xl">
              Preguntas sobre {servicio.nombreCorto.toLowerCase()}
            </h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {servicio.preguntas.map((p) => (
                <details key={p.pregunta} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-marino-900 transition-colors hover:text-dorado-oscuro">
                    {p.pregunta}
                    <span aria-hidden="true" className="text-2xl leading-none text-dorado transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-pizarra group-open:animate-in group-open:fade-in group-open:slide-in-from-top-1 group-open:duration-500">
                    {p.respuesta}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {relacionados.length > 0 && (
        <section aria-labelledby="titulo-relacionados" className="border-t border-border py-16 md:py-20">
          <div className="contenedor">
            <h2 id="titulo-relacionados" className="text-3xl text-marino-900">
              También te puede interesar
            </h2>
            <ul className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
              {relacionados.map((s) => (
                <li key={s.slug}>
                  <TarjetaServicio servicio={s} conSombra />
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-pizarra">
              <Link href="/servicios" className="font-semibold text-marino-900 underline decoration-dorado underline-offset-4">
                Ver todos los servicios
              </Link>
            </p>
          </div>
        </section>
      )}

      <SeccionCta titulo={`¿Necesitas ${servicio.nombreCorto.toLowerCase()}?`} mensaje={mensaje} />
    </>
  );
}
