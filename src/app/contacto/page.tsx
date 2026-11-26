import type { Metadata } from "next";
import { EnPreparacion } from "@/components/EnPreparacion";

export const metadata: Metadata = { title: "Contacto", robots: { index: false } };

export default function Pagina() {
  return <EnPreparacion titulo="Contacto" />;
}
