import { Boton } from "./Boton";

type Accion = { href: string; texto: string };
type Props = { etiqueta: string; titulo: string; bajada: string; principal: Accion; secundaria?: Accion };

export function Hero({ etiqueta, titulo, bajada, principal, secundaria }: Props) {
  return (
    <section className="sobre-oscuro bg-tinta text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:py-24">
        <p className="font-semibold text-lima">{etiqueta}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] md:text-6xl">{titulo}</h1>
        <p className="max-w-xl text-lg text-claro">{bajada}</p>
        <div className="flex flex-wrap gap-3">
          <Boton href={principal.href}>{principal.texto}</Boton>
          {secundaria && <Boton href={secundaria.href} variante="borde">{secundaria.texto}</Boton>}
        </div>
      </div>
    </section>
  );
}
