import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { Galeria } from "@/components/secciones/Galeria";
import { SeccionCta } from "@/components/secciones/SeccionCta";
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
      <CabeceraPagina
        migas={[{ nombre: "Trabajos", ruta: "/trabajos" }]}
        antetitulo="Trabajos realizados"
        titulo="Trabajos de pintura y decoración"
        entradilla="Una selección de trabajos reales en viviendas y edificios. Pulsa en cualquier foto para verla en grande."
      />
      <section className="py-12 md:py-20">
        <div className="contenedor">
          <Galeria trabajos={trabajosPublicados} categorias={categorias} />
        </div>
      </section>
      <SeccionCta titulo="¿Quieres un resultado así en tu casa?" />
    </>
  );
}
