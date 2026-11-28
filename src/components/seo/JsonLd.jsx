/**
 * Inserta datos estructurados JSON-LD en la página.
 * Se reemplaza "<" por su código unicode para evitar inyección de HTML (XSS),
 * como recomienda la documentación de Next.js.
 */
export function JsonLd({ datos }) {
  const lista = Array.isArray(datos) ? datos : [datos];
  return lista.map((d, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
    />
  ));
}
