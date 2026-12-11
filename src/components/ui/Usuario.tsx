import Image from "next/image";
import type { Usuario as Datos } from "@/content/proyectos";

/** Ficha del usuario para quien se diseñó el proyecto. */
export default function Usuario({ usuario }: { usuario: Datos }) {
  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm">
        <Image
          src={usuario.foto.src}
          alt={usuario.foto.alt}
          fill
          className="object-cover"
          sizes="(max-width: 767px) 100vw, 40vw"
        />
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="t-subtitulo text-burgundy">El usuario</h2>
          <h3 className="t-seccion">{usuario.nombre}</h3>
          <ul className="flex flex-wrap gap-2">
            {usuario.datos.map((d) => (
              <li key={d} className="t-aux rounded-full border border-ink/20 px-3 py-1">
                {d}
              </li>
            ))}
          </ul>
          <p className="t-texto max-w-2xl">{usuario.descripcion}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {usuario.rasgos.map((r) => (
            <div key={r.titulo} className="flex flex-col gap-2 border-t border-ink/15 pt-4">
              <h4 className="t-etiqueta">{r.titulo}</h4>
              <ul className="t-texto flex flex-col gap-2 text-base text-ink/75">
                {r.lista.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
