import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, MessagesSquare, Palette, ShieldCheck } from "lucide-react";
import { Aparecer } from "@/components/animacion/Aparecer";
import { Parallax } from "@/components/animacion/Parallax";
import { BotonesContacto } from "@/components/contacto/BotonesContacto";
import { SeccionCta } from "@/components/secciones/SeccionCta";
import { TarjetaServicio } from "@/components/secciones/TarjetaServicio";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/config/site";
import { servicios } from "@/content/servicios";
import { trabajos } from "@/content/trabajos";
import { esquemaNegocio, esquemaWeb } from "@/lib/datos-estructurados";
import juanraTrabajando from "@/assets/equipo/juanra-trabajando.jpg";

export const metadata = {
  // En la portada el título es absoluto (no usa la plantilla "%s | CROMA")
  title: { absolute: "CROMA | Pintores en El Ejido y Almería · Pintura, decoración y acabados" },
  description:
    "Empresa de pintura y decoración en El Ejido, con servicio en toda la provincia de Almería. Pintura de viviendas y fachadas, alisado de paredes, quitar gotelé, papel pintado, madera e impermeabilización. Pide presupuesto.",
  alternates: { canonical: "/" },
};

const compromisos = [
  {
    icono: ClipboardCheck,
    titulo: "La preparación primero",
    texto: "Un acabado que dura empieza antes de pintar: reparar, lijar e imprimar lo que haga falta.",
  },
  {
    icono: ShieldCheck,
    titulo: "Tu casa, protegida",
    texto: "Cubrimos suelos y muebles y dejamos todo recogido y limpio al terminar.",
  },
  {
    icono: Palette,
    titulo: "Asesoramiento real",
    texto: "Te ayudamos a elegir color, material y acabado según la estancia y el uso.",
  },
  {
    icono: MessagesSquare,
    titulo: "Trato directo",
    texto: "Hablas con quien hace el trabajo, desde el presupuesto hasta el último repaso.",
  },
];

const pasos = [
  { titulo: "Nos cuentas tu idea", texto: "Por WhatsApp, por teléfono o con el formulario de presupuesto." },
  { titulo: "Visita y presupuesto", texto: "Vemos el estado de las superficies y te damos un presupuesto detallado." },
  { titulo: "Trabajo cuidado", texto: "Protegemos, preparamos y aplicamos el acabado acordado." },
  { titulo: "Revisión final", texto: "Repasamos contigo el resultado y entregamos todo limpio." },
];

const destacados = ["muralSkyline", "salonPapelFloral", "fachadaEdificio", "rayasGrises", "mesaComedorLacada"];

export default function Inicio() {
  const fotoHero = trabajos.papelHojasDoradas;
  const mosaico = destacados.map((c) => ({ clave: c, ...trabajos[c] }));

  return (
    <>
      <JsonLd datos={[esquemaNegocio({ imagen: fotoHero.imagen.src }), esquemaWeb()]} />

      {/* PORTADA */}
      <Parallax className="relative overflow-hidden bg-white">
        <div className="contenedor grid items-center gap-10 pt-8 pb-14 md:pt-14 md:pb-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="antetitulo entrada">El Ejido · Toda la provincia de Almería</p>
            <h1
              className="entrada mt-6 text-[2.75rem] leading-[1.02] text-marino-900 sm:text-6xl lg:text-[4.4rem]"
              style={{ "--retraso": "0.08s" }}
            >
              Pintura, decoración y acabados <em className="text-dorado-oscuro">profesionales</em> en El Ejido
            </h1>
            <p
              className="entrada mt-6 max-w-xl text-base leading-relaxed text-pizarra md:text-lg"
              style={{ "--retraso": "0.16s" }}
            >
              Pintamos y renovamos viviendas, fachadas y locales. Con base en El Ejido, trabajamos en toda la
              provincia de Almería sin límite de desplazamiento: paredes lisas, papel pintado, efectos
              decorativos, madera e impermeabilización.
            </p>
            <div className="entrada mt-9" style={{ "--retraso": "0.24s" }}>
              <BotonesContacto />
              <Link
                href="/trabajos"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-marino-900 underline decoration-dorado underline-offset-[6px] hover:decoration-2"
              >
                Ver trabajos realizados
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-niebla sm:aspect-[4/3] lg:aspect-[4/5]">
              <div data-parallax className="absolute -inset-y-[8%] inset-x-0">
                <Image
                  src={fotoHero.imagen}
                  alt={fotoHero.alt}
                  fill
                  preload
                  placeholder="blur"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="entrada-imagen object-cover"
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="entrada-linea absolute -bottom-4 left-6 h-px w-2/3 bg-dorado md:-bottom-6"
            />
            <p className="absolute right-0 -bottom-10 text-xs tracking-wide text-pizarra md:-bottom-12">
              {fotoHero.titulo}. Trabajo real de nuestro equipo.
            </p>
          </div>
        </div>
      </Parallax>

      {/* COMPROMISOS */}
      <section aria-labelledby="titulo-compromisos" className="border-y border-border bg-piedra">
        <h2 id="titulo-compromisos" className="sr-only">
          Cómo trabajamos
        </h2>
        <ul className="contenedor grid gap-px py-4 sm:grid-cols-2 lg:grid-cols-4">
          {compromisos.map(({ icono: Icono, titulo, texto }, i) => (
            <Aparecer como="li" key={titulo} retraso={i * 0.06} className="flex gap-4 px-1 py-6 lg:px-6">
              <Icono className="mt-0.5 size-6 shrink-0 text-dorado-oscuro" strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3 className="font-sans text-[0.95rem] font-semibold text-marino-900">{titulo}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-pizarra">{texto}</p>
              </div>
            </Aparecer>
          ))}
        </ul>
      </section>

      {/* SERVICIOS */}
      <section aria-labelledby="titulo-servicios" className="py-20 md:py-28">
        <div className="contenedor">
          <Aparecer className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="antetitulo">Servicios</p>
              <h2 id="titulo-servicios" className="mt-4 text-4xl leading-tight text-marino-900 md:text-5xl">
                Todo lo que necesitan tus paredes, techos y superficies
              </h2>
            </div>
            <p className="text-pizarra md:col-span-5">
              Desde pintar un piso completo hasta un acabado decorativo especial. Elige un servicio para ver qué
              incluye y cómo lo hacemos.
            </p>
          </Aparecer>

          <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {servicios.map((s, i) => (
              <li key={s.slug}>
                <TarjetaServicio servicio={s} numero={i + 1} />
              </li>
            ))}
            <li className="flex flex-col justify-between bg-marino-900 p-7 text-white md:p-8">
              <p className="font-heading text-2xl leading-snug">¿No ves lo que buscas?</p>
              <p className="mt-3 text-sm text-white/70">Cuéntanos tu caso y te decimos cómo podemos ayudarte.</p>
              <Link
                href="/presupuesto"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-dorado-claro"
              >
                Consultar
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* TRABAJOS */}
      <section aria-labelledby="titulo-trabajos" className="bg-piedra py-20 md:py-28">
        <div className="contenedor">
          <Aparecer className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="antetitulo">Trabajos realizados</p>
              <h2 id="titulo-trabajos" className="mt-4 max-w-2xl text-4xl leading-tight text-marino-900 md:text-5xl">
                Resultados que se ven en cada detalle
              </h2>
            </div>
            <Link href="/trabajos" className={buttonVariants({ variant: "outline", size: "xl", className: "self-start bg-transparent" })}>
              Ver todos los trabajos
              <ArrowRight aria-hidden="true" />
            </Link>
          </Aparecer>

          <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-6 md:grid-rows-2 md:gap-4">
            {mosaico.map((t, i) => (
              <Aparecer
                como="li"
                key={t.clave}
                retraso={i * 0.05}
                className={
                  i === 0
                    ? "col-span-2 row-span-2 md:col-span-2"
                    : i === 1
                      ? "md:col-span-2"
                      : i === 2
                        ? "md:col-span-2 md:row-span-2"
                        : "md:col-span-1"
                }
              >
                <figure className="group relative h-full min-h-48 overflow-hidden bg-niebla md:min-h-56">
                  <Image
                    src={t.imagen}
                    alt={t.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-marino-950/75 to-transparent p-4 pt-10 text-xs font-medium text-white sm:text-sm">
                    {t.titulo}
                  </figcaption>
                </figure>
              </Aparecer>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESO */}
      <section aria-labelledby="titulo-proceso" className="py-20 md:py-28">
        <div className="contenedor grid gap-14 lg:grid-cols-12">
          <Aparecer className="lg:col-span-4">
            <p className="antetitulo">Cómo trabajamos</p>
            <h2 id="titulo-proceso" className="mt-4 text-4xl leading-tight text-marino-900 md:text-5xl">
              Un proceso claro, sin sorpresas
            </h2>
            <p className="mt-5 text-pizarra">
              Sabes en todo momento qué vamos a hacer, cuánto va a costar y cuándo estará terminado.
            </p>
          </Aparecer>
          <ol className="grid gap-px bg-border sm:grid-cols-2 lg:col-span-8">
            {pasos.map((p, i) => (
              <Aparecer como="li" key={p.titulo} retraso={i * 0.06} className="bg-white p-7 md:p-9">
                <span className="font-heading text-5xl text-dorado">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-sans text-lg font-semibold text-marino-900">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pizarra">{p.texto}</p>
              </Aparecer>
            ))}
          </ol>
        </div>
      </section>

      {/* EQUIPO */}
      <section aria-labelledby="titulo-equipo" className="sobre-oscuro overflow-hidden bg-marino-900 text-white">
        <div className="contenedor grid items-center gap-12 py-20 md:grid-cols-12 md:py-0">
          <Aparecer className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none md:py-20">
            <div className="relative aspect-[3/4] overflow-hidden bg-marino-800">
              <Image
                src={juanraTrabajando}
                alt={`${site.responsable.nombreCorto}, pintor de CROMA, trabajando en una vivienda`}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover object-top"
              />
            </div>
            <div aria-hidden="true" className="absolute -right-4 -bottom-4 hidden h-2/3 w-2/3 border border-dorado/40 md:block" style={{ zIndex: -1 }} />
          </Aparecer>
          <Aparecer className="md:col-span-6 md:col-start-7" retraso={0.1}>
            <p className="antetitulo">Quiénes somos</p>
            <h2 id="titulo-equipo" className="mt-4 text-4xl leading-tight md:text-5xl">
              Detrás de CROMA hay un oficio de muchos años
            </h2>
            <p className="mt-6 leading-relaxed text-white/75">
              CROMA nace del trabajo de {site.responsable.nombreCorto}, pintor profesional en El Ejido con muchos
              años de experiencia en pintura, decoración y acabados. La misma forma de trabajar de siempre, ahora
              con una marca pensada para el cliente de hoy.
            </p>
            <Link
              href="/sobre-nosotros"
              className={buttonVariants({ variant: "contorno-claro", size: "xl", className: "mt-9" })}
            >
              Conócenos
              <ArrowRight aria-hidden="true" />
            </Link>
          </Aparecer>
        </div>
      </section>

      {/* ZONA */}
      <section aria-labelledby="titulo-zona" className="py-20 md:py-24">
        <Aparecer className="contenedor grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="antetitulo">Dónde trabajamos</p>
            <h2 id="titulo-zona" className="mt-4 text-4xl leading-tight text-marino-900 md:text-5xl">
              El Ejido y toda la provincia de Almería
            </h2>
            <p className="mt-5 max-w-xl text-pizarra">
              Nuestra base está en El Ejido y nos desplazamos a cualquier localidad de la provincia de Almería,
              sin límite de distancia. Allí donde esté tu obra, te preparamos un presupuesto sin compromiso.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:justify-self-end">
            <Link href="/zonas/el-ejido" className={buttonVariants({ variant: "outline", size: "xl" })}>
              Pintores en El Ejido
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/zonas/almeria" className={buttonVariants({ variant: "outline", size: "xl" })}>
              Toda la provincia de Almería
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Aparecer>
      </section>

      <SeccionCta />
    </>
  );
}
