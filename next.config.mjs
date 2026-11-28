/**
 * Cabeceras de seguridad que se envían con cada página.
 * - HSTS: obliga al navegador a usar siempre HTTPS.
 * - nosniff: el navegador no "adivina" el tipo de archivo (evita ataques).
 * - Referrer-Policy: no se envía la URL completa a otras webs al pulsar un enlace.
 * - Permissions-Policy: la web no usa cámara, micrófono ni ubicación.
 * - frame-ancestors / X-Frame-Options: nadie puede incrustar la web en otra (evita "clickjacking").
 */
const cabecerasSeguridad = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // AVIF primero (más ligero), WebP como alternativa
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: cabecerasSeguridad }];
  },
  async redirects() {
    return [
      // Mientras solo haya una zona, /zonas lleva a El Ejido (temporal: cambiará al añadir zonas)
      { source: "/zonas", destination: "/zonas/el-ejido", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
