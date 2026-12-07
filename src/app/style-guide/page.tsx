import Image from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import UnderlineLink from "@/components/ui/UnderlineLink";
import Pill from "@/components/ui/Pill";
import ProjectCard from "@/components/ui/ProjectCard";
import BrandTexture from "@/components/ui/BrandTexture";
import { proyectos } from "@/content/proyectos";

export const metadata: Metadata = {
  title: "Style guide — Linae (interno)",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Crema Mineral", hex: "#F5F2EB", className: "bg-cream text-ink" },
  { name: "Blanco Puro", hex: "#FFFFFF", className: "bg-paper text-ink" },
  { name: "Negro Puro", hex: "#000000", className: "bg-ink text-paper" },
  { name: "Borgoña de Autor", hex: "#6B2D38", className: "bg-burgundy text-paper" },
  { name: "Verde Salvia", hex: "#8A9A86", className: "bg-sage text-ink" },
  { name: "Rosa Polvoriento", hex: "#D4A3A5", className: "bg-dustyrose text-ink" },
];

const typeScale: { label: string; cssVar: string; fontVar: string; sample: string }[] = [
  { label: "Display", cssVar: "--fs-display", fontVar: "--font-title", sample: "Linæ" },
  { label: "H1", cssVar: "--fs-h1", fontVar: "--font-title", sample: "Diseñar desde la escucha" },
  { label: "H2", cssVar: "--fs-h2", fontVar: "--font-title", sample: "Proyectos seleccionados" },
  {
    label: "Subtítulo",
    cssVar: "--fs-subtitle",
    fontVar: "--font-subtitle",
    sample: "BRANDING — 2025",
  },
  {
    label: "Texto",
    cssVar: "--fs-body",
    fontVar: "--font-body",
    sample: "El diseño es un acto de empatía.",
  },
  {
    label: "Auxiliar",
    cssVar: "--fs-aux",
    fontVar: "--font-aux",
    sample: "Investigar · Prototipar · Materializar.",
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="container-brand flex flex-col gap-6 py-12">
      <h2
        className="text-xs uppercase tracking-[0.2em] text-burgundy"
        style={{ fontFamily: "var(--font-subtitle)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleGuidePage() {
  return (
    <main className="flex flex-col">
      <Section title="01 — Color">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <div
              key={s.hex}
              className={`${s.className} flex h-28 flex-col justify-end rounded-sm border border-ink/10 p-3 text-xs`}
            >
              <span style={{ fontFamily: "var(--font-aux)" }}>{s.name}</span>
              <span className="opacity-70">{s.hex}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="02 — Escala tipográfica (clamp, responsive)">
        <div className="flex flex-col gap-6">
          {typeScale.map((t) => (
            <div key={t.label} className="border-b border-ink/10 pb-4">
              <p
                className="text-xs uppercase tracking-wide text-ink/40"
                style={{ fontFamily: "var(--font-aux)" }}
              >
                {t.label} · var({t.cssVar})
              </p>
              <p
                style={{
                  fontFamily: `var(${t.fontVar})`,
                  fontSize: `var(${t.cssVar})`,
                  lineHeight: 1.1,
                }}
              >
                {t.sample}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="03 — Retícula (12 columnas desktop / 4 mobile)">
        <div className="grid grid-cols-4 gap-3 md:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`flex h-16 items-center justify-center rounded-sm bg-sage/20 text-xs text-ink/50 ${
                i >= 4 ? "hidden md:flex" : ""
              }`}
              style={{ fontFamily: "var(--font-aux)" }}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </Section>

      <Section title="04 — Botones">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="#" variant="primary">
            Ver proyectos
          </Button>
          <Button href="#" variant="secondary">
            Escríbeme
          </Button>
        </div>
      </Section>

      <Section title="05 — Link subrayado (hover)">
        <div className="flex gap-8">
          <UnderlineLink href="#">Sobre mí</UnderlineLink>
          <UnderlineLink href="#">Ver caso de estudio</UnderlineLink>
        </div>
      </Section>

      <Section title="06 — Tag / categoría">
        <div className="flex gap-3">
          <Pill categoria="Branding" />
          <Pill categoria="Producto" />
          <Pill categoria="Investigación" />
        </div>
      </Section>

      <Section title="07 — Tarjeta de proyecto">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} proyecto={p} />
          ))}
        </div>
      </Section>

      <Section title="08 — Patrón / textura de marca (uso de baja frecuencia)">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <BrandTexture variant="sage">
            <div className="flex h-48 items-center justify-center p-6 text-center">
              <p style={{ fontFamily: "var(--font-title)" }} className="text-2xl">
                Fondo — Verde Salvia
              </p>
            </div>
          </BrandTexture>
          <BrandTexture variant="burgundy">
            <div className="flex h-48 items-center justify-center p-6 text-center text-paper">
              <p style={{ fontFamily: "var(--font-title)" }} className="text-2xl">
                Fondo — Borgoña
              </p>
            </div>
          </BrandTexture>
        </div>
        <p className="text-xs text-ink/50" style={{ fontFamily: "var(--font-aux)" }}>
          Extraída del Brand Book (cap. 2, &quot;Textura&quot;): solo como fondo de sección
          full-bleed con baja frecuencia visual, nunca como elemento protagonista ni con
          colores fuera de la paleta oficial.
        </p>
      </Section>

      <Section title="09 — Logotipo e isotipo">
        <div className="flex flex-wrap items-end gap-10">
          <div className="flex flex-col gap-2">
            <Image
              src="/assets/brand/linae-logotype.png"
              alt="Logotipo Linæ Design"
              width={280}
              height={149}
            />
            <span className="text-xs text-ink/50" style={{ fontFamily: "var(--font-aux)" }}>
              Wordmark — recortado en alta resolución del Brand Book
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <Image
              src="/assets/brand/linae-isotipo-badge.png"
              alt="Isotipo de Linæ, el monograma æ, en formato de badge"
              width={120}
              height={113}
              className="rounded-sm"
            />
            <span className="text-xs text-ink/50" style={{ fontFamily: "var(--font-aux)" }}>
              Badge / favicon — mismo origen
            </span>
          </div>
        </div>
        <p className="text-xs text-burgundy" style={{ fontFamily: "var(--font-aux)" }}>
          Pendiente real: estos son recortes en alta resolución del PDF, no un archivo
          vectorial (SVG/AI). Sirven para web, pero para impresión/gran formato se sigue
          necesitando el vector original de Yuliana.
        </p>
      </Section>

      <Section title="10 — Cursor personalizado">
        <p className="text-sm text-ink/70" style={{ fontFamily: "var(--font-aux)" }}>
          Activo en esta página (en dispositivos con mouse): un punto borgoña sigue el
          cursor 1:1, sin inercia. El efecto magnético sobre botones/links y el suavizado
          llegan en Fase 4.
        </p>
      </Section>
    </main>
  );
}
