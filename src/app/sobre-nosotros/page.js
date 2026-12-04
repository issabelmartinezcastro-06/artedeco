import Image from "next/image";
import { Aparecer } from "@/components/animacion/Aparecer";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { TarjetaRelieve } from "@/components/secciones/TarjetaRelieve";
import { site } from "@/config/site";
import juanraRetrato from "@/assets/equipo/juanra-retrato.webp";

export const metadata = {
  title: "Sobre nosotros",
  description: `Conoce a ${site.responsable.nombreCorto} y al equipo de ${site.nombre}, empresa de pintura, decoración y acabados en El Ejido y toda la provincia de Almería.`,
  alternates: { canonical: "/sobre-nosotros" },
};

const valores = [
  {
    titulo: "Oficio",
    texto: "Muchos años pintando viviendas, fachadas y locales. Sabemos que el resultado depende de la preparación tanto como de la pintura.",
  },
  {
    titulo: "Cuidado",
    texto: "Trabajamos dentro de tu casa como si fuera la nuestra: protegemos, ordenamos y limpiamos cada día.",
  },
  {
    titulo: "Claridad",
    texto: "Presupuestos detallados, plazos realistas y trato directo con quien hace el trabajo.",
  },
  {
    titulo: "Detalle",
    texto: "Juntas, remates, encuentros con techos y carpinterías: lo que distingue un trabajo profesional.",
  },
];

export default function SobreNosotros() {
  const { nombreCorto } = site.responsable;
  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Sobre nosotros", ruta: "/sobre-nosotros" }]}
        antetitulo="Sobre nosotros"
        titulo="Un oficio de muchos años, con una imagen nueva"
        entradilla={`${site.nombre} es la marca de pintura, decoración y acabados de ${nombreCorto}, pintor profesional en El Ejido.`}
      />

      <section className="py-16 md:py-24">
        <div className="contenedor grid gap-14 lg:grid-cols-12 lg:items-start">
          <Aparecer className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <figure>
              <div className="relative aspect-[3/4]">
                <Image
                  src={juanraRetrato}
                  alt={`Retrato de ${nombreCorto}, pintor profesional y titular de ${site.nombre}`}
                  fill
                  preload
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-sm text-pizarra">
                {nombreCorto}, pintor profesional y titular de {site.nombre}
              </figcaption>
            </figure>
          </Aparecer>

          <div className="prosa lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-relaxed text-marino-900">
              Detrás de {site.nombre} está {nombreCorto}, pintor profesional con muchos años de experiencia en El Ejido.
            </p>
            <p>
              Durante todo este tiempo ha pintado viviendas, fachadas y locales, ha alisado paredes, ha colocado
              papel pintado y ha restaurado madera. Ese trabajo diario es la base de {site.nombre}.
            </p>
            <p>
              Con base en El Ejido, trabajamos en toda la provincia de Almería, sin límite de desplazamiento.
            </p>
            <p>
              Con {site.nombre} damos un paso más: una empresa especializada en pintura, decoración, revestimientos y
              acabados profesionales, con la misma forma de trabajar de siempre. Trato cercano, preparación
              cuidadosa de cada superficie y un acabado del que estar orgullosos.
            </p>
            <h2>Por qué {site.nombre}</h2>
            <p>
              Artedecco une las dos palabras que definen nuestro trabajo: el arte de un oficio bien hecho y la
              decoración que transforma un espacio. Un nombre con un guiño al art déco, el estilo de las líneas
              limpias, la geometría y los acabados cuidados.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="titulo-valores" className="bg-piedra py-16 md:py-24">
        <div className="contenedor">
          <p className="antetitulo">Nuestra forma de trabajar</p>
          <h2 id="titulo-valores" className="mt-4 text-3xl text-marino-900 md:text-4xl">
            Lo que puedes esperar de nosotros
          </h2>
          <ul className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v, i) => (
              <Aparecer como="li" key={v.titulo} retraso={i * 0.08} className="relative hover:z-10 has-[[data-activa]]:z-10">
                <TarjetaRelieve>
                  <span aria-hidden="true" className="font-heading text-lg text-pizarra/60 transition-colors duration-500 group-hover:text-dorado-claro group-data-activa:text-dorado-claro">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-2xl text-marino-900 transition-[color,translate] duration-500 group-hover:translate-x-1 group-hover:text-white group-data-activa:translate-x-1 group-data-activa:text-white">
                    {v.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pizarra transition-colors duration-500 group-hover:text-white/70 group-data-activa:text-white/70">
                    {v.texto}
                  </p>
                </TarjetaRelieve>
              </Aparecer>
            ))}
          </ul>
        </div>
      </section>

      <SeccionCta />
    </>
  );
}
