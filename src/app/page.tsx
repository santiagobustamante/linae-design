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
        <FadeIn>
          <p
            className="text-xs uppercase tracking-[0.2em] text-burgundy"
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            {hero.kicker}
          </p>
        </FadeIn>
        <h1
          className="max-w-4xl"
          style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-display)", lineHeight: 1.05 }}
        >
          <RevealText text={hero.titulo} />
        </h1>
        <FadeIn delay={0.1}>
          <p
            className="max-w-xl text-ink/70"
            style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
          >
            {hero.intro}
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Button href="/proyectos" variant="primary">
            {hero.cta}
          </Button>
        </FadeIn>
      </section>

      <ScrollReveal variant="text" className="container-brand">
        <blockquote
          className="max-w-3xl text-ink"
          style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h1)", lineHeight: 1.15 }}
        >
          &ldquo;{metodo.filosofia}&rdquo;
        </blockquote>
      </ScrollReveal>

      <section className="container-brand flex flex-col gap-10">
        <ScrollReveal variant="text">
          <div className="flex items-end justify-between">
            <h2 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h2)" }}>
              Proyectos seleccionados
            </h2>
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
        <h2 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h2)" }}>
          {contacto.titulo}
        </h2>
        <p
          className="max-w-xl text-ink/70"
          style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
        >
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
