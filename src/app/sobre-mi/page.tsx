import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrandBanner from "@/components/ui/BrandBanner";
import VideoSilencioso from "@/components/ui/VideoSilencioso";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { sobreMi, metodo, practica } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "La mirada y el origen de Yuliana Salazar, diseñadora industrial de la Universidad Nacional de Colombia.",
};

export default function SobreMiPage() {
  const { retrato } = sobreMi;

  return (
    <main className="flex flex-col">
      {/* En el teléfono: título, retrato y texto. En tableta el retrato va al
          lado del título y la frase, y el texto debajo. Desde lg todo el texto
          queda a la izquierda y el retrato a la derecha, a la altura del
          título. */}
      <section className="container-brand grid gap-8 pt-12 pb-20 sm:pt-20 sm:pb-32 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-16">
        <FadeIn>
          <header className="flex flex-col gap-4">
            <h1 className="t-titulo">{sobreMi.titulo}</h1>
            <p className="flex flex-col gap-1">
              <span className="t-subtitulo text-burgundy">{sobreMi.rol}</span>
              <span className="t-texto">{sobreMi.universidad}</span>
            </p>
          </header>
        </FadeIn>

        {/* El ancho se limita aquí, en la celda: así el retrato nunca se sale de
            su columna ni pisa el texto en pantallas de unos 1024 px. */}
        <FadeIn
          delay={0.15}
          className="md:col-start-2 md:row-span-2 md:row-start-1 lg:row-span-3 lg:w-full lg:max-w-[27rem] lg:justify-self-end"
        >
          {/* El bloque rosa polvoriento, desplazado, recoge las flores del
              vestido; el relleno le deja sitio para no desbordar. */}
          <figure className="w-full max-w-[28rem] pr-3 pb-3 sm:pr-5 sm:pb-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-sm bg-dustyrose sm:translate-x-5 sm:translate-y-5"
              />
              <Image
                src={retrato.src}
                alt={retrato.alt}
                width={retrato.ancho}
                height={retrato.alto}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 639px) 90vw, 448px"
                className="relative h-auto w-full rounded-sm"
              />
            </div>
          </figure>
        </FadeIn>

        <FadeIn delay={0.1} className="max-w-2xl">
          <p className="t-entradilla">{sobreMi.presentacion}</p>
        </FadeIn>

        <FadeIn delay={0.2} className="flex max-w-2xl flex-col gap-6 md:col-span-2 lg:col-span-1">
          {sobreMi.bio.map((parrafo) => (
            <p key={parrafo.slice(0, 24)} className="t-texto text-ink/80">
              {parrafo}
            </p>
          ))}
          {/* En el teléfono no caben en una línea: van una debajo de otra, sin
              puntos sueltos. Aparte del texto, con aire a los lados y encima. */}
          <p className="t-aux mt-6 flex flex-col gap-3 uppercase tracking-[0.16em] text-burgundy sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-0">
            {sobreMi.proceso.split(" · ").map((paso, i) => (
              <span key={paso}>
                {i > 0 && (
                  <span aria-hidden="true" className="mx-5 hidden sm:inline">
                    ·
                  </span>
                )}
                {paso}
              </span>
            ))}
          </p>
        </FadeIn>
      </section>

      {/* Formación sobre la misma crema de la página: sin caja ni trama, solo
          filetes borgoña y la jerarquía tipográfica. */}
      <section aria-labelledby="formacion" className="container-brand pb-16 sm:pb-24">
        <ScrollReveal variant="text">
          <div className="flex flex-col gap-5">
            <h2 id="formacion" className="t-subtitulo text-burgundy">
              Formación
            </h2>
            <ul className="border-b border-burgundy/25">
              {sobreMi.educacion.map((e) => (
                <li
                  key={e.titulo}
                  className="grid gap-1 border-t border-burgundy/25 py-4 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-baseline md:gap-x-16 md:py-5"
                >
                  <p className="t-etiqueta text-balance text-[0.9375rem]">{e.titulo}</p>
                  <p className="t-texto text-ink/80">{e.institucion}</p>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </section>

      {/* Separador de "El método y la escucha". */}
      <BrandBanner>
        <div className="container-brand py-20 sm:py-28">
          <ScrollReveal variant="text">
            <header className="flex max-w-3xl flex-col gap-6">
              <h2 className="t-titulo text-dustyrose">{metodo.titulo}</h2>
              <p className="t-subtitulo">{metodo.subtitulo}</p>
              <blockquote className="t-entradilla max-w-2xl">
                &ldquo;{metodo.filosofia}&rdquo;
              </blockquote>
            </header>
          </ScrollReveal>
        </div>
      </BrandBanner>

      {/* El método en la práctica. Las columnas guardan la proporción de cada
          pieza (3:4 las fotos, 9:16 los videos): quedan a la misma altura sin
          recortar ninguna. */}
      <section aria-labelledby="practica" className="container-brand flex flex-col gap-5 pt-16 sm:pt-24">
        <h2 id="practica" className="t-subtitulo text-burgundy">
          {practica.titulo}
        </h2>
        <ScrollReveal variant="image">
          <ul className="grid grid-cols-[minmax(0,12fr)_minmax(0,9fr)] gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-[minmax(0,12fr)_minmax(0,9fr)_minmax(0,12fr)_minmax(0,9fr)]">
            {practica.piezas.map((p) => (
              <li key={p.src}>
                <figure className="flex flex-col gap-3">
                  <div
                    className={`relative overflow-hidden rounded-sm bg-ink/5 ${p.portada ? "aspect-[9/16]" : "aspect-[3/4]"}`}
                  >
                    {p.portada ? (
                      <VideoSilencioso src={p.src} portada={p.portada} descripcion={p.alt} />
                    ) : (
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes="(max-width: 1023px) 55vw, 390px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="t-aux text-ink/75">
                    {p.pie}
                    {p.proyecto && (
                      <>
                        {" "}
                        <Link
                          href={`/proyectos/${p.proyecto.slug}`}
                          className="text-burgundy underline underline-offset-4"
                        >
                          {p.proyecto.nombre}
                        </Link>
                      </>
                    )}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </section>

      {/* Mismas columnas que Formación: el principio a la izquierda y su
          explicación a la derecha. */}
      <section className="container-brand flex flex-col gap-12 py-16 sm:py-24">
        {metodo.valores.map((v) => (
          <ScrollReveal key={v.titulo} variant="text">
            <div className="grid gap-4 border-t border-burgundy/25 pt-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-x-16">
              <h2 className="t-subtitulo">{v.titulo}</h2>
              <p className="t-texto text-ink/80">{v.texto}</p>
            </div>
          </ScrollReveal>
        ))}
      </section>
    </main>
  );
}
