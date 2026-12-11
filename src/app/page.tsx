import Image from "next/image";
import BrandBanner from "@/components/ui/BrandBanner";
import Button from "@/components/ui/Button";
import UnderlineLink from "@/components/ui/UnderlineLink";
import CintaProyectos from "@/components/ui/CintaProyectos";
import RevealText from "@/components/motion/RevealText";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { hero, metodo, contacto, sobreMi, WHATSAPP_URL } from "@/content/site";
import { proyectos } from "@/content/proyectos";

export default function Home() {
  return (
    <main className="flex flex-col gap-24 pb-24">
      {/* La foto baja hasta pisar el banner: cose el fondo claro con el borgoña. */}
      <section className="container-brand relative z-10 grid items-center gap-12 pt-6 sm:pt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <h1 className="t-titulo text-[clamp(2.25rem,1.4rem+2.6vw,3.75rem)] leading-[1.12]">
            <RevealText text={hero.titulo} />
          </h1>
          <FadeIn delay={0.1} className="mt-6">
            <p className="t-entradilla max-w-[32rem] text-ink/75">{hero.intro}</p>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-8">
            <Button href="/sobre-mi" variant="primary">
              {hero.cta}
            </Button>
          </FadeIn>
          <FadeIn delay={0.3} className="mt-10">
            <p className="t-aux flex flex-wrap gap-x-3 uppercase tracking-[0.16em] text-burgundy">
              {sobreMi.proceso}
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.15} className="w-full max-w-[22rem] justify-self-center pr-4 pb-4 lg:-mb-40 lg:self-end lg:justify-self-end">
          <figure className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm bg-sage" />
            <Image
              src="/assets/practica/taller-tornillo-banco.jpg"
              alt="Yuliana Salazar lima una pieza sujeta en el tornillo de banco del taller"
              width={960}
              height={1280}
              loading="eager"
              sizes="(max-width: 639px) 90vw, 352px"
              className="relative h-auto w-full rounded-sm"
            />
          </figure>
        </FadeIn>
      </section>

      <BrandBanner>
        <div className="container-brand py-20 sm:py-28">
          <ScrollReveal variant="text">
            <blockquote className="t-seccion max-w-3xl">&ldquo;{metodo.filosofia}&rdquo;</blockquote>
          </ScrollReveal>
        </div>
      </BrandBanner>

      <section className="flex flex-col gap-7">
        <ScrollReveal variant="text">
          <div className="container-brand flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-seccion">Proyectos seleccionados</h2>
            <UnderlineLink href="/proyectos">Ver todos</UnderlineLink>
          </div>
        </ScrollReveal>
        <CintaProyectos proyectos={proyectos} />
      </section>

      <ScrollReveal
        variant="text"
        className="container-brand flex flex-col gap-6 border-t border-ink/10 pt-16"
      >
        <h2 className="t-seccion">{contacto.titulo}</h2>
        <p className="t-texto max-w-xl text-ink/75">
          {contacto.subtitulo} — {contacto.ciudad}.
        </p>
        <div>
          <Button
            href={WHATSAPP_URL}
            variant="secondary"
            externo
            ariaLabel={`${contacto.cta} por WhatsApp (se abre en otra pestaña)`}
          >
            {contacto.cta}
          </Button>
        </div>
      </ScrollReveal>
    </main>
  );
}
