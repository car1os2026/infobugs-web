import { rutaSolicitud } from "@/lib/site";
import { Boton } from "./Boton";

export function EnPreparacion({ titulo }: { titulo: string }) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 py-20">
      <h1 className="text-4xl font-bold">{titulo}</h1>
      <p className="text-lg text-grafito">Estamos preparando esta página.</p>
      <Boton href={rutaSolicitud} variante="tinta">Solicita soporte</Boton>
    </div>
  );
}
