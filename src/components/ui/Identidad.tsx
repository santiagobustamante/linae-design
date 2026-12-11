import Image from "next/image";
import type { Identidad as Datos } from "@/content/proyectos";

/** Los colores claros llevan el código en oscuro. */
function esClaro(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

/** Los logos y la paleta, que se abre al señalarla. */
export default function Identidad({ identidad }: { identidad: Datos }) {
  const { marca, titulo, logos, paleta } = identidad;

  return (
    <section className="flex flex-col gap-10">
      {marca && (
        <div className="flex flex-col gap-5">
          <h2 className="t-subtitulo text-burgundy">{marca.titulo}</h2>
          <figure className="flex flex-col gap-2">
            <div className="group rounded-sm bg-paper px-8 py-14 sm:px-16 sm:py-20">
              <Image
                src={marca.imagen.src}
                alt={marca.imagen.alt}
                width={2632}
                height={724}
                className="mx-auto h-auto w-full max-w-2xl transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                sizes="(max-width: 767px) 80vw, 672px"
              />
            </div>
            <figcaption className="t-aux text-ink/60">{marca.texto}</figcaption>
          </figure>
        </div>
      )}
      <div className="flex flex-col gap-5">
        <h2 className="t-subtitulo text-burgundy">{titulo}</h2>
        <div className={`grid grid-cols-1 gap-4 ${logos.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {logos.map(({ rotulo, imagen, entero, redondo }) => (
            <figure key={rotulo} className="flex flex-col gap-2">
              <div className="relative aspect-[8/5] overflow-hidden rounded-sm bg-[#f7f1e9]">
                {redondo ? (
                  <div className="absolute inset-y-3 left-1/2 aspect-square -translate-x-1/2 overflow-hidden rounded-full">
                    <Image src={imagen.src} alt={imagen.alt} fill className="object-cover" sizes="(max-width: 767px) 60vw, 20vw" />
                  </div>
                ) : (
                  <Image
                    src={imagen.src}
                    alt={imagen.alt}
                    fill
                    className={entero ? "object-contain p-6" : "object-cover"}
                    sizes="(max-width: 767px) 100vw, 50vw"
                  />
                )}
              </div>
              <figcaption className="t-aux text-ink/60">{rotulo}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <h2 className="t-subtitulo text-burgundy">Paleta de color</h2>
        <ul className="flex h-64 gap-1 pt-4 sm:h-80">
          {paleta.map((hex) => (
            <li
              key={hex}
              tabIndex={0}
              className={`flex min-w-0 flex-1 items-end justify-center overflow-hidden rounded-t-3xl rounded-b-sm border border-ink/10 pb-4 transition-all duration-500 ease-out hover:-translate-y-3 hover:flex-[2.5] focus:-translate-y-3 focus:flex-[2.5] motion-reduce:transition-none ${esClaro(hex) ? "text-ink" : "text-paper"}`}
              style={{ backgroundColor: hex }}
            >
              <span className="t-aux uppercase [writing-mode:vertical-rl] sm:[writing-mode:horizontal-tb]">{hex}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
