"use client";

import { useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import ProjectCard from "@/components/ui/ProjectCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import type { Proyecto } from "@/content/proyectos";

const categorias: Array<Proyecto["categoria"] | "Todos"> = [
  "Todos",
  "Branding",
  "Producto",
  "Investigación",
];

// Última transición de filtro: solo ella retira la marca de <html>.
let ultimaTransicion = 0;

/** Aplica el cambio dentro de una View Transition: las tarjetas se reacomodan
 * y funden (ver globals.css). Sin soporte o con reduced-motion es directo. */
function animarFiltro(aplicar: () => void) {
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reducir) return aplicar();

  const html = document.documentElement;
  const mia = ++ultimaTransicion;
  html.dataset.transicion = "filtro";
  const vt = document.startViewTransition(() => flushSync(aplicar));
  vt.ready.catch(() => {});
  vt.finished.finally(() => {
    if (ultimaTransicion === mia && html.dataset.transicion === "filtro") {
      delete html.dataset.transicion;
    }
  });
}

export default function ProjectsGrid({ proyectos }: { proyectos: Proyecto[] }) {
  const [filtro, setFiltro] = useState<(typeof categorias)[number]>("Todos");
  const [haFiltrado, setHaFiltrado] = useState(false);
  const visibles =
    filtro === "Todos" ? proyectos : proyectos.filter((p) => p.categoria === filtro);

  const elegir = (categoria: (typeof categorias)[number]) => {
    if (categoria === filtro) return;
    animarFiltro(() => {
      setFiltro(categoria);
      setHaFiltrado(true);
    });
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap gap-3">
        {categorias.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => elegir(cat)}
            aria-pressed={filtro === cat}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wide transition-colors ${
              filtro === cat
                ? "border-ink bg-ink text-paper"
                : "border-ink/20 text-ink/70 hover:border-ink"
            }`}
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => {
          const alInicio = proyectos.indexOf(p) < 2;
          return (
            <div
              key={p.slug}
              data-vt-filtro
              style={{ "--vt-nombre": `tarjeta-${p.slug}` } as CSSProperties}
            >
              <ScrollReveal variant="image" inmediato={alInicio || haFiltrado}>
                <ProjectCard proyecto={p} eager={alInicio} />
              </ScrollReveal>
            </div>
          );
        })}
      </div>
    </div>
  );
}
