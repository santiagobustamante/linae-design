import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Pill from "@/components/ui/Pill";
import UnderlineLink from "@/components/ui/UnderlineLink";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Proceso from "@/components/ui/Proceso";
import Usuarios from "@/components/motion/Usuarios";
import Valores from "@/components/ui/Valores";
import Impresos from "@/components/ui/Impresos";
import Visita from "@/components/ui/Visita";
import Piezas from "@/components/ui/Piezas";
import Empaques from "@/components/ui/Empaques";
import Presentacion from "@/components/ui/Presentacion";
import Identidad from "@/components/ui/Identidad";
import Diagnostico from "@/components/ui/Diagnostico";
import Experiencia from "@/components/motion/Experiencia";
import Agencia from "@/components/motion/Agencia";
import FichaTecnica from "@/components/ui/FichaTecnica";
import Moodboard from "@/components/motion/Moodboard";
import EstilosLuxa from "@/components/motion/modelo/EstilosLuxa";
import ManualLuxa from "@/components/motion/modelo/ManualLuxa";
import Videos from "@/components/ui/Videos";
import Revista from "@/components/motion/Revista";
import LuminaModelo from "@/components/motion/modelo/LuminaModelo";
import { SIZES_PORTADA } from "@/components/motion/SharedImageTransition";
import { proyectos } from "@/content/proyectos";

type Params = { slug: string };

export const instant = false;

export function generateStaticParams(): Params[] {
  return proyectos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = proyectos.find((p) => p.slug === slug);
  if (!proyecto) return {};
  return {
    title: proyecto.nombre,
    description: proyecto.resumenCorto,
  };
}

export default async function ProyectoPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const proyecto = proyectos.find((p) => p.slug === slug);
  if (!proyecto) notFound();

  const hero = proyecto.imagenPortada ?? proyecto.imagenes[0];
  const resto = proyecto.imagenes.filter((img) => img.src !== hero.src);
  // La pieza que queda sola en la última fila se centra, en vez de dejar un hueco.
  const suelta =
    resto.filter((img) => !img.panorama).length % 2 === 1 ? resto[resto.length - 1] : null;

  const [anchoPortada, altoPortada] = proyecto.medidasPortada;
  const proporcion = proyecto.proporcionHero ?? anchoPortada / altoPortada;
  const imagenHero = (
    <Image
      src={hero.src}
      alt={hero.alt}
      fill
      loading="eager"
      fetchPriority="high"
      className="object-cover"
      style={{ objectPosition: proyecto.posicionPortada }}
      sizes={SIZES_PORTADA}
    />
  );

  const cabecera = (
    <FadeIn>
      <header className="flex flex-col gap-4">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Pill categoria={proyecto.categoria} etiqueta={proyecto.etiqueta} />
          <span className="t-aux text-ink/60">
            {proyecto.curso}&nbsp;·&nbsp;{proyecto.anio}
          </span>
        </div>
        <h1 className="t-titulo">
          {proyecto.nombre}
        </h1>
        <p className="t-entradilla max-w-2xl text-ink/75">
          {proyecto.resumenCorto}
        </p>
      </header>
    </FadeIn>
  );
  // Sin animación propia: en la portada aterriza la imagen de la tarjeta. La
  // caja marcada con `data-vt-destino` tiene la proporción del archivo (ver
  // `medidasPortada` y `proporcionHero`).
  const portada = proyecto.portadaCompleta ? (
    <div
      data-vt-destino={proyecto.slug}
      className={`relative mx-auto w-full overflow-hidden rounded-sm ${proyecto.tarjetaContenida ? "" : "bg-paper"}`}
      style={{ aspectRatio: proporcion, maxWidth: `min(48rem, 36rem * ${proporcion})` }}
    >
      {imagenHero}
    </div>
  ) : (
    <div className="flex h-[50vh] min-h-[320px] w-full items-center justify-center overflow-hidden rounded-sm bg-paper">
      <div
        data-vt-destino={proyecto.slug}
        className="relative"
        style={{ aspectRatio: proporcion, width: `min(100%, max(50vh, 320px) * ${proporcion})` }}
      >
        {imagenHero}
      </div>
    </div>
  );
  const bloques = (rejilla: string) => (
    <ScrollReveal variant="text">
      <div className={rejilla}>
        {[
          { titulo: "Contexto", texto: proyecto.contexto },
          { titulo: "El reto", texto: proyecto.reto },
        ].map((bloque) => (
          <section key={bloque.titulo} className="flex flex-col gap-3">
            <h2 className="t-subtitulo text-burgundy">
              {bloque.titulo}
            </h2>
            <p className="t-texto">
              {bloque.texto}
            </p>
          </section>
        ))}
      </div>
    </ScrollReveal>
  );

  return (
    <main className="flex flex-col gap-12 py-12 sm:py-20">
      <div className="container-brand flex flex-col gap-12">
        <UnderlineLink href="/proyectos">← Proyectos</UnderlineLink>

        {proyecto.portadaAlLado ? (
          // El objeto entero a un lado y todo lo que lo presenta al otro.
          <div className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-10">
              {cabecera}
              {bloques("grid gap-8")}
            </div>
            <div className="order-first md:sticky md:top-6 md:order-none">
              <div
                data-vt-destino={proyecto.slug}
                className="relative mx-auto"
                style={{ aspectRatio: proporcion, width: `min(100%, max(22rem, 100svh - 18rem) * ${proporcion})` }}
              >
                {imagenHero}
              </div>
            </div>
          </div>
        ) : (
          <>
            {cabecera}
            {portada}
            {bloques("grid grid-cols-1 gap-10 lg:grid-cols-2")}
          </>
        )}

        {proyecto.desglose && (
          <ScrollReveal variant="image">
            <EstilosLuxa desglose={proyecto.desglose} />
          </ScrollReveal>
        )}

        {proyecto.agencia && (
          <ScrollReveal variant="image">
            <Agencia agencia={proyecto.agencia} />
          </ScrollReveal>
        )}
      </div>

      {(proyecto.identidad || proyecto.diagnostico) && (
        <div className="container-brand flex flex-col gap-16">
          {proyecto.modelo && (
          <ScrollReveal variant="image">
            <LuminaModelo titulo={proyecto.clavesTitulo ?? "Cómo funciona"} claves={proyecto.claves ?? []} />
          </ScrollReveal>
        )}

        {proyecto.identidad && (
            <ScrollReveal variant="image">
              <Identidad identidad={proyecto.identidad} />
            </ScrollReveal>
          )}
          {proyecto.valores && (
            <ScrollReveal variant="image">
              <Valores valores={proyecto.valores} />
            </ScrollReveal>
          )}
          {proyecto.diagnostico && (
            <ScrollReveal variant="image">
              <Diagnostico diagnostico={proyecto.diagnostico} />
            </ScrollReveal>
          )}
        </div>
      )}

      {proyecto.visita && (
        <div className="container-brand">
          <ScrollReveal variant="image">
            <Visita imagenes={proyecto.visita} />
          </ScrollReveal>
        </div>
      )}

      <Proceso pasos={proyecto.proceso} />

      {proyecto.usuario && (
        <div className="container-brand">
          <ScrollReveal variant="image">
            <Usuarios usuarios={[proyecto.usuario].flat()} />
          </ScrollReveal>
        </div>
      )}

      {proyecto.moodboard && <Moodboard imagenes={proyecto.moodboard} />}

      <div className="container-brand flex flex-col gap-12">
        {!proyecto.modelo && (!proyecto.planos || proyecto.planos.claves) && (
          <ScrollReveal variant="text">
            <section className="flex flex-col gap-5">
              <h2 className="t-subtitulo text-burgundy">
                {proyecto.clavesTitulo}
              </h2>
              {proyecto.claves.some((c) => c.imagenes) ? (
                <Experiencia momentos={proyecto.claves} />
              ) : (
                <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {proyecto.claves.map((c) => (
                    <div key={c.titulo} className="flex flex-col gap-2 border-t border-ink/15 pt-4">
                      <dt className="t-etiqueta text-[0.9375rem]">
                        {c.titulo}
                      </dt>
                      <dd className="t-texto text-ink/75">
                        {c.texto}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          </ScrollReveal>
        )}

        {proyecto.planos && (
          <ScrollReveal variant="image">
            <FichaTecnica titulo={proyecto.clavesTitulo} claves={proyecto.claves} planos={proyecto.planos} />
          </ScrollReveal>
        )}

        {proyecto.folleto && (
          <ScrollReveal variant="image">
            <Revista revista={proyecto.folleto} />
          </ScrollReveal>
        )}

        {proyecto.manual && (
          <ScrollReveal variant="image">
            <ManualLuxa manual={proyecto.manual} />
          </ScrollReveal>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <ScrollReveal variant="text" className="lg:col-span-2">
            <section className="flex flex-col gap-3">
              <h2 className="t-subtitulo text-burgundy">
                Resultado
              </h2>
              <p className="t-texto">
                {proyecto.resultado}
              </p>
            </section>
          </ScrollReveal>

          {!proyecto.sinCreditos && (
            <ScrollReveal variant="text">
              <aside className="flex flex-col gap-6 border-t border-ink/10 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <div>
                  <h3 className="t-etiqueta text-burgundy">
                    Rol de Yuliana
                  </h3>
                  <p className="t-texto">{proyecto.rolDeYuliana}</p>
                </div>
                <div>
                  <h3 className="t-etiqueta text-burgundy">
                    Equipo
                  </h3>
                  <p className="t-texto">{proyecto.equipo.join(", ")}</p>
                </div>
              </aside>
            </ScrollReveal>
          )}
        </div>

        {proyecto.empaques && (
          <ScrollReveal variant="image">
            <Empaques imagenes={proyecto.empaques} />
          </ScrollReveal>
        )}

        {proyecto.revista && (
          <ScrollReveal variant="image">
            <Revista revista={proyecto.revista} />
          </ScrollReveal>
        )}

        {proyecto.piezas && (
          <ScrollReveal variant="image">
            <Piezas imagenes={proyecto.piezas} {...proyecto.textoPiezas} />
          </ScrollReveal>
        )}

        {proyecto.impresos && (
          <ScrollReveal variant="image">
            <Impresos imagenes={proyecto.impresos} />
          </ScrollReveal>
        )}

        {proyecto.videos && (
          <ScrollReveal variant="image">
            <Videos videos={proyecto.videos} />
          </ScrollReveal>
        )}

        {proyecto.bocetos && (
          <ScrollReveal variant="image">
            <Piezas imagenes={proyecto.bocetos} titulo="Bocetos" descripcion={proyecto.textoBocetos} />
          </ScrollReveal>
        )}

        {resto.length > 0 && (
          <ScrollReveal variant="image">
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {resto.map((img) => (
                <div
                  key={img.src}
                  className={`relative w-full overflow-hidden rounded-sm bg-paper ${
                    img.panorama
                      ? "sm:col-span-2"
                      : img === suelta
                        ? "sm:col-span-2 sm:w-[calc(50%-0.5rem)] sm:justify-self-center"
                        : ""
                  }`}
                  style={{
                    aspectRatio: img.proporcion ?? (img.panorama ? 8 / 3 : 4 / 3),
                    backgroundColor: img.fondo,
                  }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className={img.llenar ? "object-cover" : "object-contain"}
                    sizes={img.panorama ? "100vw" : "(max-width: 640px) 100vw, 50vw"}
                  />
                </div>
              ))}
            </section>
          </ScrollReveal>
        )}

        {proyecto.aplicaciones && (
          <ScrollReveal variant="image">
            <section className="flex flex-col gap-5">
              <h2 className="t-subtitulo text-burgundy">
                Aplicaciones de marca · mockups conceptuales
              </h2>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {proyecto.aplicaciones.map((img) => (
                  <div
                    key={img.src}
                    className="relative aspect-square w-full overflow-hidden rounded-sm bg-paper"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {proyecto.presentacion && (
          <ScrollReveal variant="image">
            <Presentacion presentacion={proyecto.presentacion} />
          </ScrollReveal>
        )}
      </div>
    </main>
  );
}
