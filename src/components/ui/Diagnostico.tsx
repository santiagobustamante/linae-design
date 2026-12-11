import Image from "next/image";
import type { Diagnostico as Datos } from "@/content/proyectos";

/** El diagrama DEM del proyecto, con qué es y cómo leerlo. */
export default function Diagnostico({ diagnostico }: { diagnostico: Datos }) {
  const { imagen, explicacion, niveles } = diagnostico;

  return (
    <section className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="flex flex-col gap-4">
        <h2 className="t-subtitulo text-burgundy">Diagrama DEM</h2>
        <p className="t-texto">{explicacion}</p>
        <dl className="flex flex-col gap-4">
          {niveles.map((n) => (
            <div key={n.titulo} className="flex flex-col gap-1 border-t border-ink/15 pt-3">
              <dt className="t-etiqueta">{n.titulo}</dt>
              <dd className="t-texto text-ink/75">{n.puntos}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div
        className="relative w-full self-start overflow-hidden rounded-sm bg-paper"
        style={{ aspectRatio: imagen.proporcion ?? 1800 / 1396 }}
      >
        <Image src={imagen.src} alt={imagen.alt} fill className="object-contain" sizes="(max-width: 1023px) 100vw, 60vw" />
      </div>
    </section>
  );
}
