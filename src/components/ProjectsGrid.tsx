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

/** Columnas (de seis) de cada tarjeta, para que ninguna fila quede coja: las
 * primeras van grandes, de a dos, y el resto de a tres. */
function ancho(i: number, total: number) {
  if (total === 1) return "lg:col-span-4 lg:col-start-2";
  const grandes = total % 3 === 0 ? 0 : total % 3 === 2 ? 2 : Math.min(total, 4);
  return i < grandes ? "lg:col-span-3" : "lg:col-span-2";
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
            className={`t-etiqueta rounded-full border px-4 py-2 transition-colors ${
              filtro === cat
                ? "border-ink bg-ink text-paper"
                : "border-ink/20 text-ink/70 hover:border-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
        {visibles.map((p, i) => {
          const columnas = ancho(i, visibles.length);
          // En dos columnas, la última impar ocupa la fila entera.
          const solaAlFinal = visibles.length % 2 === 1 && i === visibles.length - 1;
          const alInicio = proyectos.indexOf(p) < 2;
          return (
            <div
              key={p.slug}
              data-vt-filtro
              className={`${columnas} ${solaAlFinal ? "sm:col-span-2" : ""}`}
              style={{ "--vt-nombre": `tarjeta-${p.slug}` } as CSSProperties}
            >
              <ScrollReveal variant="image" inmediato={alInicio || haFiltrado}>
                <ProjectCard proyecto={p} eager={alInicio} grande={columnas.includes("col-span-3") || columnas.includes("col-span-4")} />
              </ScrollReveal>
            </div>
          );
        })}
      </div>
    </div>
  );
}
