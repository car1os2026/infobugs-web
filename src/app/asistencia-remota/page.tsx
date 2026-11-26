import type { Metadata } from "next";
import { Boton } from "@/components/Boton";
import { Seccion } from "@/components/Seccion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Asistencia remota",
  description: "Asistencia remota para equipos Windows, Linux y Mac.",
  alternates: { canonical: "/asistencia-remota/" },
};

// Solo presentación: la herramienta de conexión se integrará en otra etapa.
const sistemas = ["Windows", "Linux", "Mac"];

const pasos = [
  "Contáctanos y acordamos la atención.",
  "Preparamos juntos la conexión en el computador con el problema.",
  "Autorizas el acceso. Puedes ver lo que se hace y cortarlo cuando quieras.",
];

export default function AsistenciaRemota() {
  return (
    <>
      <section className="sobre-oscuro bg-tinta text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 py-16">
          <h1 className="text-4xl font-bold md:text-5xl">Asistencia remota</h1>
          <p className="max-w-xl text-lg text-claro">Nos conectamos a tu equipo para ayudarte sin esperar una visita.</p>
          <Boton href="/contacto/">Pide asistencia</Boton>
        </div>
      </section>
      <Seccion titulo="Para tu equipo" bajada="La descarga desde esta página estará disponible pronto.">
        <ul className="grid gap-4 md:grid-cols-3">
          {sistemas.map((sistema) => (
            <li key={sistema} className="flex flex-col items-center gap-3 rounded-2xl border border-borde bg-white p-8 text-center">
              <svg aria-hidden="true" viewBox="0 0 64 48" className="w-24 fill-none stroke-pino" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="8" y="4" width="48" height="32" rx="4" />
                <path d="M2 44h60M24 20l6 6 12-12" />
              </svg>
              <h3 className="text-xl font-bold">{sistema}</h3>
              <p className="rounded-full bg-niebla px-4 py-1 font-semibold text-grafito">Próximamente</p>
            </li>
          ))}
        </ul>
      </Seccion>
      <Seccion titulo="Cómo funcionará la atención" blanca>
        <ol className="max-w-2xl list-decimal space-y-3 pl-6 text-lg marker:font-bold marker:text-pino">
          {pasos.map((paso) => <li key={paso}>{paso}</li>)}
        </ol>
      </Seccion>
      <section className="bg-lima">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <h2 className="text-2xl font-bold">Cuida tu seguridad</h2>
          <p className="mt-2 max-w-2xl">
            Autoriza el acceso solo a {site.nombre} y cuando tú hayas coordinado la atención.
            Nunca compartas contraseñas ni claves del banco. Si te llaman sin que lo hayas pedido, corta.
          </p>
        </div>
      </section>
    </>
  );
}
