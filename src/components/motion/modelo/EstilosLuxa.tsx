"use client";

import { useState } from "react";
import type { Proyecto } from "@/content/proyectos";
import Visor, { type Escena } from "./Visor";

/** Cada estilo señalado sobre la mesa: se destaca la parte donde se ve. */
export default function EstilosLuxa({ desglose }: { desglose: NonNullable<Proyecto["desglose"]> }) {
  const [elegido, setElegido] = useState(0);
  const [separada, setSeparada] = useState(false);
  const [conComputador, setConComputador] = useState(false);
  const estilo = desglose[elegido];

  const escena: Escena = {
    separada,
    apagadas: estilo.apagadas,
    // Con las piezas separadas el computador se saldría del cuadro.
    ocultas: conComputador && !separada ? [] : ["computador"],
    vista: estilo.vista,
  };

  const controles = [
    { rotulo: "Ver ensamblaje", activo: separada, cambiar: () => setSeparada((v) => !v) },
    { rotulo: "Con computador", activo: conComputador && !separada, cambiar: () => { setSeparada(false); setConComputador((v) => !v || separada); } },
  ];

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="t-subtitulo text-burgundy">Tres estilos, tres partes</h2>
        <p className="t-aux text-ink/60">Elige un estilo para verlo sobre la mesa. Arrastra para girarla.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:gap-10">
        <Visor escena={escena} descripcion={`Mesa Luxa en 3D. ${estilo.estilo}: ${estilo.parte}. Usa las flechas para girarla.`} />
        <div className="flex flex-col justify-between gap-6">
          <ul className="flex flex-col border-b border-ink/15">
            {desglose.map((d, i) => (
              <li key={d.estilo} className="border-t border-ink/15">
                <button
                  type="button"
                  aria-expanded={i === elegido}
                  onClick={() => setElegido(i)}
                  className="flex w-full cursor-pointer items-baseline gap-4 py-4 text-left"
                >
                  <span className={`t-etiqueta text-[0.9375rem] ${i === elegido ? "text-burgundy" : "text-ink/50"}`}>{d.estilo}</span>
                  <span className="t-aux ml-auto text-ink/60">{d.parte}</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none ${i === elegido ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="t-texto pb-4">{d.texto}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            {controles.map((c) => (
              <button
                key={c.rotulo}
                type="button"
                role="switch"
                aria-checked={c.activo}
                onClick={c.cambiar}
                className="t-etiqueta group flex cursor-pointer items-center justify-between gap-4"
              >
                {c.rotulo}
                <span aria-hidden className={`flex h-7 w-12 rounded-full p-1 transition-colors ${c.activo ? "bg-burgundy" : "bg-ink/15"}`}>
                  <span className={`size-5 rounded-full bg-cream transition-transform motion-reduce:transition-none ${c.activo ? "translate-x-5" : ""}`} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
