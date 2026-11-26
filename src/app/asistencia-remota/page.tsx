import type { Metadata } from "next";
import { EnPreparacion } from "@/components/EnPreparacion";

export const metadata: Metadata = { title: "Asistencia remota", robots: { index: false } };

export default function Pagina() {
  return <EnPreparacion titulo="Asistencia remota" />;
}
