import { CtaBanner } from "@/components/CtaBanner";
import { Hero } from "@/components/Hero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Seccion } from "@/components/Seccion";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustSection } from "@/components/TrustSection";
import { rutaSolicitud } from "@/lib/site";

export default function Inicio() {
  return (
    <>
      <Hero
        etiqueta="Soporte TI y redes para PYMEs"
        titulo="Que la tecnología no detenga tu negocio."
        bajada="Resolvemos fallas, cuidamos tus equipos y te explicamos todo en simple."
        principal={{ href: rutaSolicitud, texto: "Solicita soporte ahora" }}
        secundaria={{ href: "/servicios/soporte-ti/", texto: "Conoce el soporte TI" }}
      />
      <Seccion titulo="En qué te ayudamos">
        <div className="grid gap-4 md:grid-cols-2">
          <ServiceCard
            titulo="Soporte TI"
            descripcion="Asistencia técnica y mantenimiento para que tu operación no se detenga."
            puntos={["Gestión de incidentes", "Mantenimiento preventivo", "Soporte especializado de infraestructura"]}
            enlace={{ href: "/servicios/soporte-ti/", texto: "Ver Soporte TI" }}
          />
          <ServiceCard
            titulo="Redes y Conectividad"
            descripcion="Instalamos, configuramos y mantenemos la red de tu empresa."
            puntos={["Diseño de redes empresariales", "Cableado estructurado", "Conectividad segura"]}
          />
        </div>
      </Seccion>
      <Seccion titulo="Cómo trabajamos" blanca>
        <ProcessSteps />
      </Seccion>
      <TrustSection />
      <CtaBanner />
    </>
  );
}
