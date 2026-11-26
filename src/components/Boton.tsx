import Link from "next/link";

const estilos = {
  lima: "bg-lima text-tinta hover:bg-white",
  tinta: "bg-tinta text-white hover:bg-pino",
  borde: "border-2 border-white text-white hover:bg-white hover:text-tinta",
};

type Props = { href: string; variante?: keyof typeof estilos; children: React.ReactNode };

export function Boton({ href, variante = "lima", children }: Props) {
  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold ${estilos[variante]}`}>
      {children}
    </Link>
  );
}
