import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { Hero } from "@/components/Hero";
import { Seccion } from "@/components/Seccion";
import { ServiceCard } from "@/components/ServiceCard";
import { rutaSolicitud } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: "Infobugs: servicios informáticos y productos de continuidad operativa para PYMEs, en Curicó.",
  alternates: { canonical: "/quienes-somos/" },
};

const principios = [
  { titulo: "Cercanía", descripcion: "Hablamos en simple y entendemos primero cómo trabaja tu negocio." },
  { titulo: "Prevención", descripcion: "Es mejor detectar una falla antes de que detenga tu operación." },
  { titulo: "Claridad", descripcion: "Te contamos qué pasó, qué hicimos y qué conviene hacer después." },
];

export default function QuienesSomos() {
  return (
    <>
      <Hero
        etiqueta="Quiénes somos"
        titulo="Ayudamos a que tu empresa siga funcionando."
        bajada="Infobugs es una empresa de servicios informáticos de Curicó, Chile, dedicada a dar soporte a empresas."
        principal={{ href: rutaSolicitud, texto: "Solicita soporte" }}
      />
      <Seccion titulo="Nuestra historia">
        <div className="max-w-2xl space-y-4 text-lg">
          <p>Infobugs se ha dedicado a dar soporte a empresas, acompañándolas cuando la tecnología falla y cuidando que falle lo menos posible.</p>
          <p>Nuestro foco es la continuidad operativa de las PYMEs: ofrecemos servicios y productos para que los equipos, la red y la información de tu negocio estén disponibles cuando los necesitas.</p>
          <p>Para una empresa pequeña o mediana, una hora detenida se nota. Por eso buscamos responder con rapidez, proponer soluciones a la medida y mantener un trato directo.</p>
        </div>
      </Seccion>
      <Seccion titulo="Cómo queremos trabajar contigo" blanca>
        <div className="grid gap-4 md:grid-cols-3">
          {principios.map((p) => <ServiceCard key={p.titulo} {...p} />)}
        </div>
      </Seccion>
      <CtaBanner />
    </>
  );
}
