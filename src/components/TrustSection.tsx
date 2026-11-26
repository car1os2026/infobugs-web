import { Seccion } from "./Seccion";

// Reemplazar solo con testimonios y cifras reales y autorizados.
const items = [
  { titulo: "[Testimonio real]", texto: "[Nombre, cargo y empresa del cliente]" },
  { titulo: "[Tiempo de respuesta]", texto: "[Plazo que se pueda cumplir]" },
  { titulo: "[Clientes o años de experiencia]", texto: "[Cifra verificable]" },
];

export function TrustSection() {
  return (
    <Seccion titulo="Por qué confiar en nosotros" blanca>
      <ul className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.titulo} className="rounded-2xl border border-dashed border-pino p-6">
            <h3 className="text-xl font-bold">{item.titulo}</h3>
            <p className="mt-2 text-grafito">{item.texto}</p>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
