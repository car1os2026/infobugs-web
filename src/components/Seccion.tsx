type Props = { titulo: string; bajada?: string; blanca?: boolean; children: React.ReactNode };

export function Seccion({ titulo, bajada, blanca, children }: Props) {
  return (
    <section className={blanca ? "bg-white" : undefined}>
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h2 className="text-3xl font-bold md:text-4xl">{titulo}</h2>
        {bajada && <p className="mt-3 max-w-2xl text-lg text-grafito">{bajada}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
