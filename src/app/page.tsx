import BrandBanner from "@/components/ui/BrandBanner";
import Button from "@/components/ui/Button";
import UnderlineLink from "@/components/ui/UnderlineLink";
import ProjectCard from "@/components/ui/ProjectCard";
import RevealText from "@/components/motion/RevealText";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { hero, metodo, contacto, WHATSAPP_URL } from "@/content/site";
import { proyectos } from "@/content/proyectos";

export default function Home() {
  const destacados = proyectos.slice(0, 3);

  return (
    <main className="flex flex-col gap-24 pb-24">
      <section className="container-brand flex flex-col gap-8 pt-12 sm:pt-20">
        <h1 className="t-titulo max-w-5xl">
          <RevealText text={hero.titulo} />
        </h1>
        <FadeIn delay={0.1}>
          <p className="t-entradilla max-w-xl text-ink/75">{hero.intro}</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Button href="/proyectos" variant="primary">
            {hero.cta}
          </Button>
        </FadeIn>
      </section>

      <BrandBanner>
        <div className="container-brand py-20 sm:py-28">
          <ScrollReveal variant="text">
            <figure className="flex max-w-3xl flex-col gap-6">
              <figcaption className="t-miga">{metodo.titulo}</figcaption>
              <blockquote className="t-seccion">&ldquo;{metodo.filosofia}&rdquo;</blockquote>
            </figure>
          </ScrollReveal>
        </div>
      </BrandBanner>

      <section className="container-brand flex flex-col gap-10">
        <ScrollReveal variant="text">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-seccion">Proyectos seleccionados</h2>
            <UnderlineLink href="/proyectos">Ver todos</UnderlineLink>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {destacados.map((p) => (
            <ScrollReveal key={p.slug} variant="image">
              <ProjectCard proyecto={p} />
            </ScrollReveal>
          ))}
        </div>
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
