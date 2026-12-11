import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";
import FadeIn from "@/components/motion/FadeIn";
import { proyectos } from "@/content/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Branding y producto: los proyectos de Yuliana Salazar / Linae Design.",
};

export default function ProyectosPage() {
  return (
    <main className="container-brand flex flex-col gap-10 py-12 sm:py-20">
      <FadeIn>
        <header className="flex flex-col gap-4">
          <h1 className="t-titulo">Proyectos</h1>
        </header>
      </FadeIn>
      <ProjectsGrid proyectos={proyectos} />
    </main>
  );
}
