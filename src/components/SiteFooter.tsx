import Link from "next/link";
import { navegacion, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="sobre-oscuro bg-tinta text-claro">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-titulo text-2xl font-bold text-white">{site.nombre.toLowerCase()}</p>
          <p className="mt-2">Soporte TI y redes para PYMEs.</p>
        </div>
        <address className="not-italic">
          <p><a href={`tel:${site.telefonoEnlace}`} className="inline-flex min-h-11 items-center hover:text-lima">{site.telefono}</a></p>
          <p><a href={`mailto:${site.correo}`} className="inline-flex min-h-11 items-center hover:text-lima">{site.correo}</a></p>
          <p>{site.horario}</p>
          <p>{site.ubicacion}</p>
        </address>
        <nav aria-label="Pie de página">
          <ul>
            {navegacion.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-lima">
                  {item.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
