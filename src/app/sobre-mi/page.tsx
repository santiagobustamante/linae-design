import type { Metadata } from "next";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { sobreMi, metodo } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "La mirada y el origen de Yuliana Salazar, diseñadora industrial.",
};

export default function SobreMiPage() {
  return (
    <main className="container-brand flex flex-col gap-16 py-12 sm:py-20">
      <FadeIn>
        <header className="flex flex-col gap-4">
          <p
            className="text-xs uppercase tracking-[0.2em] text-burgundy"
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            {sobreMi.rol}
          </p>
          <h1 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-display)" }}>
            {sobreMi.titulo}
          </h1>
        </header>
      </FadeIn>

      <FadeIn delay={0.1}>
        <section className="flex max-w-3xl flex-col gap-5">
          {sobreMi.bio.map((parrafo) => (
            <p
              key={parrafo.slice(0, 24)}
              style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
            >
              {parrafo}
            </p>
          ))}
          <p
            className="text-sm uppercase tracking-wide text-burgundy"
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            {sobreMi.proceso}
          </p>
        </section>
      </FadeIn>

      <ScrollReveal variant="text">
        <section className="flex flex-col gap-6">
          <h2
            className="text-xs uppercase tracking-[0.2em] text-burgundy"
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            Formación
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {sobreMi.educacion.map((e) => (
              <li key={e.titulo} className="border-b border-ink/10 pb-3">
                <p style={{ fontFamily: "var(--font-title)" }} className="text-lg">
                  {e.titulo}
                </p>
                <p
                  className="text-sm text-ink/60"
                  style={{ fontFamily: "var(--font-aux)" }}
                >
                  {e.institucion}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal variant="text">
        <section className="flex max-w-3xl flex-col gap-8 border-t border-ink/10 pt-12">
          <h2 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h2)" }}>
            {metodo.titulo}
          </h2>
          <blockquote style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h1)", lineHeight: 1.15 }}>
            &ldquo;{metodo.filosofia}&rdquo;
          </blockquote>
          <div className="flex flex-col gap-6">
            {metodo.valores.map((v) => (
              <div key={v.titulo}>
                <p style={{ fontFamily: "var(--font-title)" }} className="text-xl">
                  {v.titulo}
                </p>
                <p
                  className="text-ink/70"
                  style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
                >
                  {v.texto}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
