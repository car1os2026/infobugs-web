import type { NextConfig } from "next";

// GitHub Pages publica en /<repositorio>; el flujo de publicación define esta variable.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Mantiene las direcciones del sitio WordPress (/contacto/, /servicios/, etc.)
  trailingSlash: true,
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
