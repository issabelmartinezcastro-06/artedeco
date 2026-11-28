import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { TarjetaServicio } from "@/components/secciones/TarjetaServicio";
import { servicios } from "@/content/servicios";

export const metadata = {
  title: "Servicios de pintura y decoración en El Ejido",
  description:
    "Pintura interior y exterior, fachadas, alisado de paredes y gotelé, papel pintado y efectos decorativos, barnizado de madera, impermeabilización y tratamiento de humedades en El Ejido y toda la provincia de Almería.",
  alternates: { canonical: "/servicios" },
};

export default function Servicios() {
  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Servicios", ruta: "/servicios" }]}
        antetitulo="Servicios"
        titulo="Servicios de pintura, decoración y acabados"
        entradilla="Trabajamos en viviendas, edificios, locales y naves de El Ejido y de toda la provincia de Almería. Cada servicio empieza por una buena preparación de la superficie, porque de ella depende que el acabado dure."
      />
      <section className="py-16 md:py-24">
        <div className="contenedor">
          <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s, i) => (
              <li key={s.slug}>
                <TarjetaServicio servicio={s} numero={i + 1} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SeccionCta />
    </>
  );
}
