"use client";

import { useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Proyecto } from "@/content/proyectos";

/**
 * Los proyectos en una cinta que no para. La lista va dos veces y la cinta se
 * corre justo una: así el final empalma con el principio. Se detiene al
 * señalarla, al recorrerla con el teclado o con su botón.
 */
export default function CintaProyectos({ proyectos }: { proyectos: Proyecto[] }) {
  const [quieta, setQuieta] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="cinta" data-quieta={quieta || undefined}>
        <ul className="cinta-pista flex w-max">
          {[false, true].flatMap((copia) =>
            proyectos.map((p) => (
              <li
                key={`${p.slug}-${copia}`}
                aria-hidden={copia || undefined}
                className={`w-[max(19rem,26vw)] shrink-0 py-3 pr-5 sm:w-[max(24rem,26vw)] sm:pr-8 ${copia ? "cinta-copia" : ""}`}
              >
                <ProjectCard proyecto={p} copia={copia} />
              </li>
            ))
          )}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setQuieta(!quieta)}
        aria-pressed={quieta}
        className="cinta-boton t-etiqueta container-brand self-start py-2 text-left text-ink/60 hover:text-burgundy"
      >
        {quieta ? "▶ Reanudar" : "❚❚ Pausar"}
      </button>
    </div>
  );
}
