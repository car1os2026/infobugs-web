type Props = { titulo: string; bajada?: string; blanca?: boolean; principal?: boolean; children: React.ReactNode };

export function Seccion({ titulo, bajada, blanca, principal, children }: Props) {
  const Titulo = principal ? "h1" : "h2";
  return (
    <section className={blanca ? "bg-white" : undefined}>
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Titulo className="text-3xl font-bold md:text-4xl">{titulo}</Titulo>
        {bajada && <p className="mt-3 max-w-2xl text-lg text-grafito">{bajada}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
