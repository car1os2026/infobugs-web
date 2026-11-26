import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Seccion } from "@/components/Seccion";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustSection } from "@/components/TrustSection";

export const metadata: Metadata = {
  title: "Soporte TI para PYMEs",
  description: "Asistencia técnica, gestión de incidentes y mantenimiento preventivo para PYMEs.",
  alternates: { canonical: "/servicios/soporte-ti/" },
};

const servicios = [
  { titulo: "Algo no funciona", descripcion: "Gestión de incidentes: nos avisas, lo revisamos y te mantenemos al tanto.", puntos: ["Computadores lentos o que no encienden", "Problemas con correo, impresoras o programas"] },
  { titulo: "Que no vuelva a pasar", descripcion: "Mantenimiento preventivo para detectar fallas antes de que te frenen.", puntos: ["Actualizaciones y limpieza de equipos", "Revisión de respaldos y antivirus"] },
  { titulo: "Tu infraestructura al día", descripcion: "Soporte especializado para la tecnología que sostiene tu operación.", puntos: ["Servidores y almacenamiento", "Cuentas de usuario y permisos"] },
];

const preguntas = [
  { p: "¿Atienden en remoto o en terreno?", r: "Partimos en remoto cuando se puede. Si hace falta, coordinamos una visita." },
  { p: "¿Cuánto cuesta?", r: "[Explicar la modalidad: por evento, bolsa de horas o plan mensual]" },
  { p: "¿En qué zonas atienden?", r: "[Comunas o regiones con atención en terreno]" },
];

export default function SoporteTI() {
  return (
    <>
      <Hero
        etiqueta="Soporte TI para PYMEs"
        titulo="¿Se cayó algo? Te ayudamos a que tu equipo siga trabajando."
        bajada="Asistencia remota y en terreno, mantenimiento preventivo y una explicación clara de lo que pasó."
        principal={{ href: "#solicitud", texto: "Solicita soporte ahora" }}
        secundaria={{ href: "#solicitud", texto: "Agenda una asesoría gratuita" }}
      />
      <Seccion titulo="Qué hacemos por ti">
        <div className="grid gap-4 md:grid-cols-3">
          {servicios.map((s) => <ServiceCard key={s.titulo} {...s} />)}
        </div>
      </Seccion>
      <Seccion titulo="Cómo funciona" blanca>
        <ProcessSteps />
      </Seccion>
      <TrustSection />
      <Seccion titulo="Preguntas frecuentes">
        <div className="max-w-3xl space-y-3">
          {preguntas.map(({ p, r }) => (
            <details key={p} className="rounded-xl border border-borde bg-white px-5">
              <summary className="min-h-12 cursor-pointer py-3 font-semibold">{p}</summary>
              <p className="pb-4 text-grafito">{r}</p>
            </details>
          ))}
        </div>
      </Seccion>
      <div id="solicitud">
        <Seccion titulo="Solicita soporte" bajada="Completa el formulario y cuéntanos qué necesitas.">
          <div className="max-w-3xl">
            <ContactForm />
          </div>
        </Seccion>
      </div>
    </>
  );
}
