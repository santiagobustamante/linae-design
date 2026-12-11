"use client";

import { useState } from "react";
import Image from "next/image";
import type { Proyecto } from "@/content/proyectos";

/** Los momentos de la experiencia como pestañas, cada uno con sus imágenes. */
export default function Experiencia({ momentos }: { momentos: Proyecto["claves"] }) {
  const [activo, setActivo] = useState(0);
  const momento = momentos[activo];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {momentos.map((m, i) => (
          <button
            key={m.titulo}
            type="button"
            aria-pressed={i === activo}
            onClick={() => setActivo(i)}
            className="t-etiqueta cursor-pointer rounded-full border border-ink px-5 py-3 transition-colors aria-pressed:border-burgundy aria-pressed:bg-burgundy aria-pressed:text-cream"
          >
            {m.titulo}
          </button>
        ))}
      </div>
      <p className="t-entradilla max-w-3xl" aria-live="polite">
        {momento.texto}
      </p>
      <p className="t-aux text-ink/60">Pasa el puntero o toca una imagen para ver la propuesta.</p>
      {/* La clave reinicia la entrada escalonada al cambiar de momento. */}
      <ul key={momento.titulo} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {momento.imagenes?.map((img, i) => (
          <li
            key={img.src}
            tabIndex={0}
            className="anim-momento group relative aspect-square overflow-hidden rounded-lg"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            />
            {img.propuesta && (
              <p className="t-aux absolute inset-0 flex items-end overflow-y-auto bg-gradient-to-t from-burgundy from-45% to-burgundy/40 p-3 text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none sm:p-4">
                {img.propuesta}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
