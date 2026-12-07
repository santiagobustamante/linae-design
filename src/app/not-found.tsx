import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="container-brand flex flex-1 flex-col items-start justify-center gap-6 py-24">
      <p
        className="text-xs uppercase tracking-[0.2em] text-burgundy"
        style={{ fontFamily: "var(--font-subtitle)" }}
      >
        Error 404
      </p>
      <h1 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-h1)" }}>
        Esta página no existe.
      </h1>
      <p
        className="max-w-xl text-ink/70"
        style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
      >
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
