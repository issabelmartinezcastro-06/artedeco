import { Building2, Layers, PaintRoller, ShieldCheck, Sparkles, TreePine, Umbrella } from "lucide-react";

// Solo se importan los iconos usados, para no cargar la librería entera
const iconos = { Building2, Layers, PaintRoller, ShieldCheck, Sparkles, TreePine, Umbrella };

export function IconoServicio({ nombre, className }) {
  const Icono = iconos[nombre] ?? PaintRoller;
  return <Icono className={className} strokeWidth={1.4} aria-hidden="true" />;
}
