import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";
import FadeIn from "@/components/motion/FadeIn";
import { proyectos } from "@/content/proyectos";
import { capituloProyectos } from "@/content/site";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Branding, producto e investigación: los proyectos de Yuliana Salazar / Linae Design.",
};

export default function ProyectosPage() {
  return (
    <main className="container-brand flex flex-col gap-10 py-12 sm:py-20">
      <FadeIn>
        <header className="flex flex-col gap-4">
          <p className="t-miga text-burgundy">{capituloProyectos}</p>
          <h1 className="t-titulo">Proyectos</h1>
        </header>
      </FadeIn>
      <ProjectsGrid proyectos={proyectos} />
    </main>
  );
}
