"use client";

import { useActionState } from "react";
import { enviarSolicitud, type Estado } from "@/lib/solicitud";

const inicial: Estado = { ok: false, mensaje: "", valores: {}, intento: 0 };
const campo = "mt-1 w-full rounded-lg border border-grafito bg-white px-3 py-3 text-tinta";

const campos = [
  { name: "nombre", texto: "Nombre", type: "text", autoComplete: "name", required: true, max: 100 },
  { name: "empresa", texto: "Empresa (opcional)", type: "text", autoComplete: "organization", required: false, max: 100 },
  { name: "correo", texto: "Correo", type: "email", autoComplete: "email", required: true, max: 150 },
  { name: "telefono", texto: "Teléfono (opcional)", type: "tel", autoComplete: "tel", required: false, max: 30 },
];

export function ContactForm() {
  const [estado, accion, enviando] = useActionState(enviarSolicitud, inicial);

  return (
    <form key={estado.intento} action={accion} className="grid gap-4 rounded-2xl border border-borde bg-white p-6 md:grid-cols-2">
      {campos.map((c) => (
        <label key={c.name} className="font-semibold">
          {c.texto}
          <input className={campo} name={c.name} type={c.type} autoComplete={c.autoComplete} required={c.required} maxLength={c.max} defaultValue={estado.valores[c.name]} />
        </label>
      ))}
      <label className="font-semibold md:col-span-2">
        ¿Qué necesitas?
        <select className={campo} name="motivo" defaultValue={estado.valores.motivo}>
          <option>Soporte para un problema</option>
          <option>Asesoría gratuita</option>
          <option>Mantenimiento preventivo</option>
          <option>Redes y conectividad</option>
          <option>Otra consulta</option>
        </select>
      </label>
      <label className="font-semibold md:col-span-2">
        Cuéntanos qué pasa
        <textarea className={campo} name="detalle" rows={5} required maxLength={2000} defaultValue={estado.valores.detalle} />
      </label>
      <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={enviando} className="min-h-12 rounded-full bg-tinta px-6 font-semibold text-white hover:bg-pino disabled:opacity-60 md:justify-self-start">
        {enviando ? "Enviando…" : "Enviar solicitud"}
      </button>
      <p role="status" className={`md:col-span-2 font-semibold ${estado.ok ? "text-pino" : "text-red-800"}`}>
        {estado.mensaje}
      </p>
    </form>
  );
}
