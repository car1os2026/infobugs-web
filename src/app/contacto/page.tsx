import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos para pedir soporte TI, ayuda con tu red o una asesoría.",
  alternates: { canonical: "/contacto/" },
};

const datos = [
  { titulo: "Teléfono", valor: site.telefono, href: `tel:${site.telefonoEnlace}` },
  { titulo: "Correo", valor: site.correo, href: `mailto:${site.correo}` },
  { titulo: "Horario", valor: site.horario },
  { titulo: "Dónde estamos", valor: site.ubicacion },
];

export default function Contacto() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <h1 className="text-4xl font-bold md:text-5xl">Hablemos</h1>
      <p className="mt-3 max-w-2xl text-lg text-grafito">Cuéntanos qué necesitas con tus palabras.</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
        <ContactForm />
        <dl className="sobre-oscuro space-y-4 rounded-2xl bg-tinta p-6 text-white">
          {datos.map((d) => (
            <div key={d.titulo}>
              <dt className="font-semibold text-lima">{d.titulo}</dt>
              <dd className="break-words">
                {d.href ? <a href={d.href} className="underline underline-offset-4">{d.valor}</a> : d.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
