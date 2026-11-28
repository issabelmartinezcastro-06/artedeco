import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NoEncontrada() {
  return (
    <section className="contenedor flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="antetitulo">Error 404</p>
      <h1 className="mt-4 text-5xl text-marino-900 md:text-6xl">Esta página no existe</h1>
      <p className="mt-5 max-w-lg text-pizarra">
        Puede que la dirección haya cambiado. Te dejamos los accesos principales.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonVariants({ size: "xl" })}>Ir al inicio</Link>
        <Link href="/servicios" className={buttonVariants({ variant: "outline", size: "xl" })}>Ver servicios</Link>
      </div>
    </section>
  );
}
