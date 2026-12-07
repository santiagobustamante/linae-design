import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Pill from "@/components/ui/Pill";
import UnderlineLink from "@/components/ui/UnderlineLink";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import ProcesoPinned from "@/components/motion/ProcesoPinned";
import BeforeAfterSlider from "@/components/motion/BeforeAfterSlider";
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

const LUXA_BOCETO = "/assets/proyectos/luxa/04-boceto-fondo-oscuro.webp";
const LUXA_RESULTADO = "/assets/proyectos/luxa/05-resultado-fondo-oscuro.webp";

export default async function ProyectoPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const proyecto = proyectos.find((p) => p.slug === slug);
  if (!proyecto) notFound();

  const hero = proyecto.imagenPortada ?? proyecto.imagenes[0];
  const restoCompleto = proyecto.imagenes.filter((img) => img.src !== hero.src);
  const isLuxa = proyecto.slug === "luxa";
  const resto = isLuxa
    ? restoCompleto.filter((img) => img.src !== LUXA_BOCETO && img.src !== LUXA_RESULTADO)
    : restoCompleto;
  const boceto = restoCompleto.find((img) => img.src === LUXA_BOCETO);
  const resultado = restoCompleto.find((img) => img.src === LUXA_RESULTADO);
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

  return (
    <main className="flex flex-col gap-12 py-12 sm:py-20">
      <div className="container-brand flex flex-col gap-12">
        <UnderlineLink href="/proyectos">← Proyectos</UnderlineLink>

        <FadeIn>
          <header className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Pill categoria={proyecto.categoria} />
              <span className="text-xs text-ink/50" style={{ fontFamily: "var(--font-aux)" }}>
                {proyecto.curso} · {proyecto.anio}
              </span>
            </div>
            <h1 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-display)" }}>
              {proyecto.nombre}
            </h1>
            <p
              className="max-w-2xl text-ink/70"
              style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
            >
              {proyecto.resumenCorto}
            </p>
          </header>
        </FadeIn>

        {/* Sin animación propia: aquí aterriza la imagen de la tarjeta. La caja
            marcada con `data-vt-destino` tiene la proporción del archivo (ver
            `medidasPortada` y `proporcionHero`). */}
        {proyecto.portadaCompleta ? (
          <div
            data-vt-destino={proyecto.slug}
            className="relative mx-auto w-full overflow-hidden rounded-sm bg-paper"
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
        )}

        <ScrollReveal variant="text">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {[
              { titulo: "Contexto", texto: proyecto.contexto },
              { titulo: "El reto", texto: proyecto.reto },
            ].map((bloque) => (
              <section key={bloque.titulo} className="flex flex-col gap-3">
                <h2
                  className="text-xs uppercase tracking-[0.2em] text-burgundy"
                  style={{ fontFamily: "var(--font-subtitle)" }}
                >
                  {bloque.titulo}
                </h2>
                <p style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}>
                  {bloque.texto}
                </p>
              </section>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <ProcesoPinned pasos={proyecto.proceso} />

      <div className="container-brand flex flex-col gap-12">
        <ScrollReveal variant="text">
          <section className="flex flex-col gap-5">
            <h2
              className="text-xs uppercase tracking-[0.2em] text-burgundy"
              style={{ fontFamily: "var(--font-subtitle)" }}
            >
              {proyecto.clavesTitulo}
            </h2>
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {proyecto.claves.map((c) => (
                <div key={c.titulo} className="flex flex-col gap-2 border-t border-ink/15 pt-4">
                  <dt className="text-xl" style={{ fontFamily: "var(--font-title)" }}>
                    {c.titulo}
                  </dt>
                  <dd className="text-sm text-ink/70" style={{ fontFamily: "var(--font-aux)" }}>
                    {c.texto}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <ScrollReveal variant="text" className="lg:col-span-2">
            <section className="flex flex-col gap-3">
              <h2
                className="text-xs uppercase tracking-[0.2em] text-burgundy"
                style={{ fontFamily: "var(--font-subtitle)" }}
              >
                Resultado
              </h2>
              <p style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}>
                {proyecto.resultado}
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal variant="text">
            <aside className="flex flex-col gap-6 border-t border-ink/10 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <div>
                <h3
                  className="text-xs uppercase tracking-wide text-ink/40"
                  style={{ fontFamily: "var(--font-aux)" }}
                >
                  Rol de Yuliana
                </h3>
                <p style={{ fontFamily: "var(--font-aux)" }}>{proyecto.rolDeYuliana}</p>
              </div>
              <div>
                <h3
                  className="text-xs uppercase tracking-wide text-ink/40"
                  style={{ fontFamily: "var(--font-aux)" }}
                >
                  Equipo
                </h3>
                <p style={{ fontFamily: "var(--font-aux)" }}>{proyecto.equipo.join(", ")}</p>
              </div>
            </aside>
          </ScrollReveal>
        </div>

        {isLuxa && boceto && resultado && (
          <ScrollReveal variant="image" className="flex flex-col gap-3">
            <h2
              className="text-xs uppercase tracking-[0.2em] text-burgundy"
              style={{ fontFamily: "var(--font-subtitle)" }}
            >
              Del boceto al resultado
            </h2>
            <BeforeAfterSlider
              before={boceto.src}
              after={resultado.src}
              beforeAlt={boceto.alt}
              afterAlt={resultado.alt}
            />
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
              <h2
                className="text-xs uppercase tracking-[0.2em] text-burgundy"
                style={{ fontFamily: "var(--font-subtitle)" }}
              >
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
      </div>
    </main>
  );
}
