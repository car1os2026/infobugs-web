"use server";

export type Estado = {
  ok: boolean;
  mensaje: string;
  valores: Record<string, string>;
  intento: number;
};

const limites = { nombre: 100, empresa: 100, correo: 150, telefono: 30, motivo: 60, detalle: 2000 };

export async function enviarSolicitud(previo: Estado, datos: FormData): Promise<Estado> {
  const valores = Object.fromEntries(
    Object.entries(limites).map(([campo, max]) => [campo, String(datos.get(campo) ?? "").trim().slice(0, max)]),
  );
  const responder = (ok: boolean, mensaje: string): Estado => ({
    ok,
    mensaje,
    valores: ok ? {} : valores,
    intento: previo.intento + 1,
  });

  // Campo trampa: las personas no lo ven; si viene lleno, es un robot.
  if (datos.get("sitio_web")) return responder(false, "No pudimos enviar la solicitud.");

  if (!valores.nombre || !valores.detalle || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.correo)) {
    return responder(false, "Revisa tu nombre, un correo válido y la descripción del problema.");
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  const fallo = "No pudimos enviar tu solicitud. Contáctanos por teléfono o correo.";
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Formulario sin configurar: faltan RESEND_API_KEY, CONTACT_TO o CONTACT_FROM.");
    return responder(false, fallo);
  }

  try {
    const respuesta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: valores.correo,
        subject: `Solicitud web: ${valores.motivo}`,
        text: Object.entries(valores).map(([campo, valor]) => `${campo}: ${valor}`).join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!respuesta.ok) {
      console.error("Resend respondió", respuesta.status);
      return responder(false, fallo);
    }
  } catch (error) {
    console.error("Error al enviar la solicitud", error);
    return responder(false, fallo);
  }

  return responder(true, "Recibimos tu solicitud. Te contactaremos pronto.");
}
