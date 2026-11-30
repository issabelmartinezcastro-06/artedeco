import { BotonesContacto } from "@/components/contacto/BotonesContacto";
import { GaleriaTrabajos } from "@/components/secciones/GaleriaTrabajos";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { Migas } from "@/components/seo/Migas";
import { ContainerAnimated, ContainerStagger } from "@/components/ui/animated-gallery";
import { categorias, trabajosPublicados } from "@/content/trabajos";

export const metadata = {
  title: "Trabajos realizados de pintura y decoración",
  description:
    "Fotos de trabajos reales: pintura interior, papel pintado, efectos decorativos, fachadas, lacado de muebles y reformas antes y después en El Ejido y la provincia de Almería.",
  alternates: { canonical: "/trabajos" },
};

export default function Trabajos() {
  return (
    <>
      {/* Hero y galería comparten el fondo marino. overflow-clip (y no hidden) para no romper el efecto sticky */}
      <section className="sobre-oscuro relative overflow-clip bg-marino-900 text-white">
        {/* Resplandor en los colores de la marca, detrás de las fotos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-64 h-[60vh] bg-[radial-gradient(60%_60%_at_50%_50%,rgb(184_151_90_/_0.32),rgb(61_90_128_/_0.28)_55%,transparent_100%)] sm:blur-3xl"
        />
        <div className="contenedor relative z-10 pt-10 md:pt-14">
          <Migas migas={[{ nombre: "Trabajos", ruta: "/trabajos" }]} claro />
          <ContainerStagger className="mx-auto mt-8 flex max-w-3xl flex-col items-center text-center">
            <ContainerAnimated>
              <p className="antetitulo">Trabajos realizados</p>
            </ContainerAnimated>
            <ContainerAnimated>
              <h1 className="mt-4 text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl">Trabajos de pintura y decoración</h1>
            </ContainerAnimated>
            <ContainerAnimated>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                Una selección de trabajos reales en viviendas y edificios. Pulsa en cualquier foto para verla en grande.
              </p>
            </ContainerAnimated>
            <ContainerAnimated className="mt-7">
              <BotonesContacto tono="oscuro" className="justify-center" />
            </ContainerAnimated>
          </ContainerStagger>
        </div>
        <div className="relative mt-8">
          <GaleriaTrabajos trabajos={trabajosPublicados} categorias={categorias} />
        </div>
      </section>
      <SeccionCta titulo="¿Quieres un resultado así en tu casa?" />
    </>
  );
}
