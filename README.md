# Sitio Infobugs

Next.js (exportación estática), TypeScript y Tailwind CSS. Idioma de la interfaz y comentarios: español.

    npm run dev      # desarrollo en http://localhost:3000
    npm run build    # genera el sitio estático en out/
    npm run lint

- Datos de contacto: `src/lib/site.ts`
- Colores y tipografías: `src/app/globals.css` y `src/app/layout.tsx`
- Formulario: se envía mediante FormSubmit al correo de `site.ts`; el primer envío pide activación por correo
- Publicación: `.github/workflows/pages.yml` (en GitHub: Settings → Pages → Source: GitHub Actions)

## Pendiente
- Herramienta de asistencia remota
- Hosting definitivo y dominio infobugs.cl
