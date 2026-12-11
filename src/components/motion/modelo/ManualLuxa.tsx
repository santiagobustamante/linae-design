"use client";

import { useState } from "react";
import type { Proyecto } from "@/content/proyectos";
import Visor, { type Escena } from "./Visor";

const BOTON =
  "t-etiqueta cursor-pointer rounded-full border border-ink px-3 py-3 disabled:cursor-default disabled:opacity-30 sm:px-5";

/** El manual de uso, paso a paso: la mesa se va armando con cada uno. */
export default function ManualLuxa({ manual }: { manual: NonNullable<Proyecto["manual"]> }) {
  const [paso, setPaso] = useState(0);
  const actual = manual[paso];

  const escena: Escena = {
    separada: actual.separada ?? false,
    ocultas: actual.ocultas,
    apagadas: actual.apagadas ?? [],
    vista: actual.vista,
  };

  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">Manual de uso</h2>
      <div className="grid items-center gap-5 lg:grid-cols-[2fr_1fr] lg:gap-8">
        <Visor escena={escena} descripcion={`Paso ${paso + 1} del manual: ${actual.titulo}`} />
        <div className="flex flex-col gap-3" aria-live="polite">
          <p className="t-aux text-ink/60">
            Paso {paso + 1} de {manual.length}
          </p>
          <h3 className="t-subtitulo">{actual.titulo}</h3>
          <p className="t-texto">{actual.texto}</p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        <button type="button" onClick={() => setPaso((p) => p - 1)} disabled={paso === 0} className={BOTON}>
          Anterior
        </button>
        <button type="button" onClick={() => setPaso((p) => p + 1)} disabled={paso === manual.length - 1} className={BOTON}>
          Siguiente
        </button>
      </div>
    </section>
  );
}
