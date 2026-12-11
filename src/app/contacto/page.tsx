import type { Metadata } from "next";
import BrandBanner from "@/components/ui/BrandBanner";
import FormularioContacto from "@/components/ui/FormularioContacto";
import FadeIn from "@/components/motion/FadeIn";
import { contacto, marca } from "@/content/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Mesas de trabajo y colaboración con Linae Design, en Bogotá.",
};

export default function ContactoPage() {
  return (
    <main className="flex flex-col">
      <BrandBanner prioridad>
        <div className="container-brand py-16 sm:py-24">
          <FadeIn>
            <header className="flex max-w-3xl flex-col gap-5">
              <h1 className="t-titulo text-dustyrose">{contacto.titulo}</h1>
              <p className="t-subtitulo">{contacto.subtitulo}</p>
              <p className="t-entradilla">{marca.claim}</p>
            </header>
          </FadeIn>
        </div>
      </BrandBanner>

      <FadeIn delay={0.1}>
        <div className="container-brand py-12 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <FormularioContacto />
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
