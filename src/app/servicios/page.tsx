import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { Seccion } from "@/components/Seccion";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Soporte TI, redes y conectividad para la continuidad operativa de tu PYME.",
  alternates: { canonical: "/servicios/" },
};

export default function Servicios() {
  return (
    <>
      <Seccion principal titulo="Servicios para que tu empresa no se detenga" bajada="Servicios y productos de continuidad operativa para PYMEs.">
        <div className="grid gap-4 md:grid-cols-2">
          <ServiceCard
            titulo="Soporte TI"
            descripcion="Asistencia técnica y mantenimiento de sistemas."
            puntos={["Gestión de incidentes", "Mantenimiento preventivo", "Soporte especializado de infraestructura"]}
            enlace={{ href: "/servicios/soporte-ti/", texto: "Ver Soporte TI" }}
          />
          <ServiceCard
            titulo="Redes y Conectividad"
            descripcion="Instalación, configuración y mantenimiento de infraestructura de red."
            puntos={["Diseño de redes empresariales", "Cableado estructurado", "Conectividad segura"]}
            enlace={{ href: "/contacto/", texto: "Consultar por redes" }}
          />
        </div>
      </Seccion>
      <CtaBanner />
    </>
  );
}
