import type { Metadata } from "next";
import { Boton } from "@/components/Boton";
import { Seccion } from "@/components/Seccion";
import { asistenciaRemota, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Asistencia remota",
  description: "Descarga la herramienta de asistencia remota para Windows, Mac o Linux.",
  alternates: { canonical: "/asistencia-remota/" },
};

const { herramienta, descargas } = asistenciaRemota;

const pasos = [
  "Contáctanos primero y acordamos la atención.",
  `Descarga y abre ${herramienta} en el computador con el problema.`,
  "Dicta a nuestro técnico el número que aparece en pantalla.",
  "Acepta la conexión. Puedes ver lo que se hace y cortarla cuando quieras.",
];

export default function AsistenciaRemota() {
  return (
    <>
      <section className="sobre-oscuro bg-tinta text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 py-16">
          <h1 className="text-4xl font-bold md:text-5xl">Asistencia remota</h1>
          <p className="max-w-xl text-lg text-claro">Nos conectamos a tu equipo para ayudarte sin esperar una visita.</p>
          <Boton href="/contacto/">Contáctanos antes de conectarte</Boton>
        </div>
      </section>
      <Seccion titulo="Descarga según tu equipo">
        <ul className="grid gap-4 md:grid-cols-3">
          {descargas.map((d) => (
            <li key={d.sistema} className="rounded-2xl border border-borde bg-white p-6">
              <h3 className="text-xl font-bold">{d.sistema}</h3>
              <a href={d.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-tinta px-6 font-semibold text-white hover:bg-pino">
                Descargar {herramienta}
                <span className="sr-only"> para {d.sistema} (se abre en otra pestaña)</span>
              </a>
            </li>
          ))}
        </ul>
      </Seccion>
      <Seccion titulo="Cómo conectarte" blanca>
        <ol className="max-w-2xl list-decimal space-y-3 pl-6 text-lg marker:font-bold marker:text-pino">
          {pasos.map((paso) => <li key={paso}>{paso}</li>)}
        </ol>
      </Seccion>
      <section className="bg-lima">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <h2 className="text-2xl font-bold">Cuida tu seguridad</h2>
          <p className="mt-2 max-w-2xl">
            Entrega el número de conexión solo a un técnico de {site.nombre} con quien tú hayas coordinado la atención.
            Nunca compartas contraseñas ni claves del banco. Si te llaman sin que lo hayas pedido, corta.
          </p>
        </div>
      </section>
    </>
  );
}
