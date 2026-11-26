"use client";

import Link from "next/link";
import { useState } from "react";
import { navegacion, rutaSolicitud, site } from "@/lib/site";

export function SiteHeader() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="border-b border-borde bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3">
        <Link href="/" onClick={cerrar} className="font-titulo text-2xl font-bold">
          {site.nombre.toLowerCase()}
        </Link>
        <button
          type="button"
          className="min-h-11 rounded-full border border-tinta px-5 font-semibold lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? "Cerrar" : "Menú"}
        </button>
        <nav
          id="menu"
          aria-label="Principal"
          className={`${abierto ? "flex" : "hidden"} w-full flex-col gap-1 pt-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:pt-0`}
        >
          {navegacion.map((item) => (
            <Link key={item.href} href={item.href} onClick={cerrar} className="flex min-h-11 items-center hover:text-pino">
              {item.texto}
            </Link>
          ))}
          <Link
            href={rutaSolicitud}
            onClick={cerrar}
            className="flex min-h-11 items-center justify-center rounded-full bg-tinta px-5 font-semibold text-white hover:bg-pino"
          >
            Solicita soporte
          </Link>
        </nav>
      </div>
    </header>
  );
}
