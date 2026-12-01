import { Instrument_Serif, Manrope } from "next/font/google";
import { Cabecera } from "@/components/layout/Cabecera";
import { Pie } from "@/components/layout/Pie";
import { SubirAlInicio } from "@/components/layout/SubirAlInicio";
import { BarraContactoMovil } from "@/components/contacto/BarraContactoMovil";
import { BotonesFlotantes } from "@/components/contacto/BotonesFlotantes";
import { Analiticas } from "@/components/legal/Analiticas";
import { site } from "@/config/site";
import "./globals.css";

// next/font descarga las fuentes al compilar y las sirve desde la propia web:
// sin peticiones a Google al visitar la página (mejor privacidad y velocidad).
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nombre} | Pintura y decoración en El Ejido y Almería`,
    template: `%s | ${site.nombre}`,
  },
  description: site.descripcion,
  applicationName: site.nombre,
  // Hasta tener dominio definitivo, no se indexa (ver src/config/site.js)
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.nombre,
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#0e1b2c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${manrope.variable} ${instrumentSerif.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Cabecera />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie />
        <BarraContactoMovil />
        <BotonesFlotantes />
        <SubirAlInicio />
        <Analiticas />
      </body>
    </html>
  );
}
