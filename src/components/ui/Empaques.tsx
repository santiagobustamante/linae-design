import Image from "next/image";
import type { Imagen } from "@/content/proyectos";

/** Los troqueles de la caja, que se levantan al señalarlos. */
export default function Empaques({ imagenes }: { imagenes: Imagen[] }) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="t-subtitulo text-burgundy">Empaque para llevar</h2>
        <p className="t-texto max-w-2xl">
          Troqueles de la caja con manija, en tres colores de la paleta, lisos y con cuadrícula.
        </p>
      </div>
      <ul className="flex flex-wrap justify-center gap-4">
        {imagenes.map((img) => (
          <li
            key={img.src}
            className="relative w-full rounded-sm bg-paper transition-transform duration-300 ease-out hover:-translate-y-2 hover:-rotate-1 motion-reduce:transition-none sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
            style={{ aspectRatio: img.proporcion }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-contain p-3"
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
