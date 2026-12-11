import Image from "next/image";
import type { Imagen } from "@/content/proyectos";

/** Las fotos del local en columnas, cada una en su proporción. */
export default function Visita({ imagenes }: { imagenes: Imagen[] }) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="t-subtitulo text-burgundy">La panadería hoy</h2>
        <p className="t-texto max-w-2xl">
          El local en Bogotá: el punto de partida para el diagnóstico y para cada propuesta.
        </p>
      </div>
      <ul className="columns-2 gap-4 lg:columns-3">
        {imagenes.map((img) => (
          <li
            key={img.src}
            className="group relative mb-4 break-inside-avoid overflow-hidden rounded-sm"
            style={{ aspectRatio: img.proporcion }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              sizes="(max-width: 1023px) 50vw, 33vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
