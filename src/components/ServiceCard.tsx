import Link from "next/link";

type Props = { titulo: string; descripcion: string; puntos?: string[]; enlace?: { href: string; texto: string } };

export function ServiceCard({ titulo, descripcion, puntos, enlace }: Props) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-borde bg-white p-6">
      <h3 className="text-xl font-bold">{titulo}</h3>
      <p className="text-grafito">{descripcion}</p>
      {puntos && (
        <ul className="list-disc pl-5 marker:text-pino">
          {puntos.map((punto) => <li key={punto}>{punto}</li>)}
        </ul>
      )}
      {enlace && (
        <Link href={enlace.href} className="mt-auto inline-flex min-h-11 items-center font-semibold text-pino underline underline-offset-4">
          {enlace.texto}
        </Link>
      )}
    </article>
  );
}
