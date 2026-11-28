/**
 * Muestra un dato legal o, si falta, un aviso bien visible de que está pendiente.
 * Así no se publica nada inventado y es fácil ver qué queda por completar.
 */
export function Dato({ valor }) {
  if (valor) return <strong className="font-semibold text-marino-900">{valor}</strong>;
  return (
    <mark className="rounded bg-dorado-claro/40 px-1.5 py-0.5 text-sm font-semibold text-marino-900">
      [Pendiente de completar]
    </mark>
  );
}
