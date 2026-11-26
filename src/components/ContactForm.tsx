"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const campo = "mt-1 w-full rounded-lg border border-grafito bg-white px-3 py-3 text-tinta";

const campos = [
  { name: "nombre", texto: "Nombre", type: "text", autoComplete: "name", required: true, max: 100 },
  { name: "empresa", texto: "Empresa (opcional)", type: "text", autoComplete: "organization", required: false, max: 100 },
  { name: "email", texto: "Correo", type: "email", autoComplete: "email", required: true, max: 150 },
  { name: "telefono", texto: "Teléfono (opcional)", type: "tel", autoComplete: "tel", required: false, max: 30 },
];

type Estado = "inicial" | "enviando" | "enviado" | "error";

// El sitio es estático (GitHub Pages): el envío por correo lo hace FormSubmit.
export function ContactForm() {
  const [estado, setEstado] = useState<Estado>("inicial");

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = Object.fromEntries(new FormData(formulario));
    setEstado("enviando");
    try {
      const respuesta = await fetch(`https://formsubmit.co/ajax/${site.correo}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...datos, _subject: `Solicitud web: ${datos.motivo}`, _template: "table" }),
        signal: AbortSignal.timeout(15_000),
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok || String(resultado.success) !== "true") throw new Error(resultado.message);
      formulario.reset();
      setEstado("enviado");
    } catch (error) {
      console.error("No se pudo enviar la solicitud", error);
      setEstado("error");
    }
  }

  return (
    <form onSubmit={enviar} method="post" action={`https://formsubmit.co/${site.correo}`} className="grid gap-4 rounded-2xl border border-borde bg-white p-6 md:grid-cols-2">
      {campos.map((c) => (
        <label key={c.name} className="font-semibold">
          {c.texto}
          <input className={campo} name={c.name} type={c.type} autoComplete={c.autoComplete} required={c.required} maxLength={c.max} />
        </label>
      ))}
      <label className="font-semibold md:col-span-2">
        ¿Qué necesitas?
        <select className={campo} name="motivo">
          <option>Soporte para un problema</option>
          <option>Asesoría gratuita</option>
          <option>Mantenimiento preventivo</option>
          <option>Redes y conectividad</option>
          <option>Otra consulta</option>
        </select>
      </label>
      <label className="font-semibold md:col-span-2">
        Cuéntanos qué pasa
        <textarea className={campo} name="detalle" rows={5} required maxLength={2000} />
      </label>
      {/* Campo trampa contra robots */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-sm text-grafito md:col-span-2">
        Usamos tus datos solo para responderte. El envío se procesa a través del servicio FormSubmit. No incluyas contraseñas.
      </p>
      <button type="submit" disabled={estado === "enviando"} className="min-h-12 rounded-full bg-tinta px-6 font-semibold text-white hover:bg-pino disabled:opacity-60 md:justify-self-start">
        {estado === "enviando" ? "Enviando…" : "Enviar solicitud"}
      </button>
      <p role="status" className={`font-semibold md:col-span-2 ${estado === "enviado" ? "text-pino" : "text-red-800"}`}>
        {estado === "enviado" && "Recibimos tu solicitud. Te contactaremos pronto."}
        {estado === "error" && `No pudimos enviar tu solicitud. Escríbenos a ${site.correo} o llama al ${site.telefono}.`}
      </p>
    </form>
  );
}
