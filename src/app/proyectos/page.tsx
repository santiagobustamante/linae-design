import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";
import FadeIn from "@/components/motion/FadeIn";
import { proyectos } from "@/content/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Branding, producto e investigación: los proyectos de Yuliana Salazar / Linae Design.",
};

export default function ProyectosPage() {
  return (
    <main className="container-brand flex flex-col gap-10 py-12 sm:py-20">
      <FadeIn>
        <header className="flex flex-col gap-3">
          <p
            className="text-xs uppercase tracking-[0.2em] text-burgundy"
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            Portafolio
          </p>
          <h1 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h1)" }}>Proyectos</h1>
        </header>
      </FadeIn>
      <ProjectsGrid proyectos={proyectos} />
    </main>
  );
}
