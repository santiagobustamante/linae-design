import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="container-brand flex flex-1 flex-col items-start justify-center gap-6 py-24">
      <p className="t-subtitulo text-burgundy">
        Error 404
      </p>
      <h1 className="t-titulo max-w-3xl">
        Esta página no existe.
      </h1>
      <p className="t-texto max-w-xl text-ink/75">
        Puede que el enlace esté roto o que la página se haya movido. Vuelve al inicio o mira los
        proyectos del portafolio.
      </p>
      <div className="flex flex-wrap gap-4">
        <Button href="/" variant="primary">
          Volver al inicio
        </Button>
        <Button href="/proyectos" variant="secondary">
          Ver proyectos
        </Button>
      </div>
    </main>
  );
}
