import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://infobugs.cl"),
  title: { default: "Infobugs | Soporte TI y redes para PYMEs", template: "%s | Infobugs" },
  description: "Soporte TI, redes y conectividad para PYMEs en Curicó, explicado en simple.",
  // La versión de prueba en GitHub Pages no debe aparecer en buscadores.
  robots: process.env.PAGES_BASE_PATH ? { index: false } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${bricolage.variable} ${instrument.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:bg-white focus:p-3">
          Ir al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
