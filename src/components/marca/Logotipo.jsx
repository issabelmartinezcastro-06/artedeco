import { cn } from "@/lib/utils";

/**
 * PROVISIONAL: logotipo solo tipográfico mientras se define la identidad de marca.
 * Cuando esté el logo definitivo, se sustituye aquí y cambia en toda la web.
 */
export function Logotipo({ className, claro = false }) {
  return (
    <span
      className={cn(
        "font-sans text-[1.35rem] leading-none font-semibold tracking-[0.32em]",
        claro ? "text-white" : "text-marino-900",
        className
      )}
    >
      CROMA
    </span>
  );
}
