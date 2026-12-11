import Image from "next/image";
import type { Imagen } from "@/content/proyectos";

/**
 * Las piezas, en columnas. Con título propio, cada imagen lleva su descripción
 * debajo; sin él, la dice al señalarla.
 */
export default function Piezas({
  imagenes,
  titulo = "Las piezas en físico",
  descripcion,
}: {
  imagenes: Imagen[];
  titulo?: string;
  descripcion?: string;
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="t-subtitulo text-burgundy">{titulo}</h2>
        {descripcion ? (
          <p className="t-texto max-w-2xl">{descripcion}</p>
        ) : (
          <p className="t-aux text-ink/60">Pasa el puntero o toca una imagen para saber qué es.</p>
        )}
      </div>
      <ul className={`columns-1 gap-4 sm:columns-2 ${imagenes.length === 2 ? "" : "lg:columns-3"}`}>
        {imagenes.filter((img) => !img.panorama).map((img) => (
          <li key={img.src} tabIndex={img.titulo ? undefined : 0} className="group mb-4 flex break-inside-avoid flex-col gap-2">
            <div className="relative overflow-hidden rounded-sm" style={{ aspectRatio: img.proporcion }}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
              {!img.titulo && img.propuesta && (
                <p className="t-aux absolute inset-x-0 bottom-0 bg-burgundy/90 p-3 text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none">
                  {img.propuesta}
                </p>
              )}
            </div>
            {img.titulo && (
              <div className="flex flex-col gap-1 pb-3">
                <h3 className="t-etiqueta text-burgundy">{img.titulo}</h3>
                {img.propuesta && <p className="t-aux text-ink/75">{img.propuesta}</p>}
              </div>
            )}
          </li>
        ))}
      </ul>
      {imagenes.filter((img) => img.panorama).map((img) => (
        <figure key={img.src} className="flex flex-col gap-2">
          <div className="relative w-full overflow-hidden rounded-sm bg-paper" style={{ aspectRatio: img.proporcion }}>
            <Image src={img.src} alt={img.alt} fill className="object-contain" sizes="100vw" />
          </div>
          {img.titulo && (
            <figcaption className="flex flex-col gap-1">
              <h3 className="t-etiqueta text-burgundy">{img.titulo}</h3>
              {img.propuesta && <p className="t-aux text-ink/75">{img.propuesta}</p>}
            </figcaption>
          )}
        </figure>
      ))}
    </section>
  );
}
