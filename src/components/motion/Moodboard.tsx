"use client";

import { useState } from "react";
import Image from "next/image";
import type { Imagen } from "@/content/proyectos";

/**
 * Mood board: la composición principal grande y, debajo, los referentes en una
 * tira que se desplaza sola. Se detiene al pasar el puntero o con el botón, y
 * con "reducir movimiento" no se mueve: se recorre con el dedo o el scroll.
 */
export default function Moodboard({ imagenes }: { imagenes: Imagen[] }) {
  const [principal, ...referentes] = imagenes;
  const [pausada, setPausada] = useState(false);

  return (
    <section className="flex flex-col gap-5">
      <div className="container-brand flex flex-col gap-5">
        <h2 className="t-subtitulo text-burgundy">Mood board</h2>
        <div
          className={`relative mx-auto w-full overflow-hidden rounded-sm ${principal.proporcion ? "max-w-xl" : "max-w-3xl"}`}
          style={{ aspectRatio: principal.proporcion ?? 4 / 3 }}
        >
          <Image
            src={principal.src}
            alt={principal.alt}
            fill
            className="object-cover"
            sizes="(max-width: 767px) 100vw, 768px"
          />
        </div>
      </div>
      <div className="tira overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className="tira-pista flex w-max"
          style={pausada ? { animationPlayState: "paused" } : undefined}
        >
          {/* La lista va dos veces para que la vuelta no tenga salto. */}
          {[false, true].map((copia) => (
            <ul
              key={String(copia)}
              aria-hidden={copia || undefined}
              className={`flex gap-4 pr-4 ${copia ? "motion-reduce:hidden" : ""}`}
            >
              {referentes.map((img) => (
                <li key={img.src} className="relative aspect-video w-72 shrink-0 overflow-hidden rounded-sm sm:w-[28rem]">
                  <Image src={img.src} alt={copia ? "" : img.alt} fill className="object-cover" sizes="448px" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container-brand flex flex-wrap justify-between gap-2">
        <p className="t-aux text-ink/60">Referentes visuales del equipo · imágenes de terceros</p>
        <button
          type="button"
          onClick={() => setPausada((p) => !p)}
          className="t-etiqueta cursor-pointer underline underline-offset-4 motion-reduce:hidden"
        >
          {pausada ? "Reanudar" : "Pausar"}
        </button>
      </div>
    </section>
  );
}
