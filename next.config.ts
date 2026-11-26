import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mantiene las direcciones del sitio WordPress (/contacto/, /servicios/, etc.)
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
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
