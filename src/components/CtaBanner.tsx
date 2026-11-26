import { rutaSolicitud } from "@/lib/site";
import { Boton } from "./Boton";

export function CtaBanner() {
  return (
    <section className="bg-lima">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 py-14">
        <h2 className="text-3xl font-bold md:text-4xl">¿Tienes un problema hoy?</h2>
        <p className="text-lg">Cuéntanos qué pasa y vemos cómo ayudarte.</p>
        <Boton href={rutaSolicitud} variante="tinta">Solicita soporte ahora</Boton>
      </div>
    </section>
  );
}
