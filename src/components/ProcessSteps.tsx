const pasos = [
  { titulo: "Nos contactas", texto: "Cuéntanos qué pasa con tus palabras. No necesitas saber el término técnico." },
  { titulo: "Diagnosticamos", texto: "En remoto cuando se puede y en terreno cuando hace falta." },
  { titulo: "Queda resuelto", texto: "Te explicamos qué pasó y cómo evitar que se repita." },
];

export function ProcessSteps() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {pasos.map((paso, i) => (
        <li key={paso.titulo} className="rounded-2xl border border-borde bg-white p-6">
          <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-lima font-bold">{i + 1}</span>
          <h3 className="mt-4 text-xl font-bold">{paso.titulo}</h3>
          <p className="mt-2 text-grafito">{paso.texto}</p>
        </li>
      ))}
    </ol>
  );
}
