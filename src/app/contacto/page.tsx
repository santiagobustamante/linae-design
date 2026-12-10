import type { Metadata } from "next";
import BrandBanner from "@/components/ui/BrandBanner";
import Button from "@/components/ui/Button";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import FadeIn from "@/components/motion/FadeIn";
import { WHATSAPP_URL, contacto, marca } from "@/content/site";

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
              <p className="t-miga">{contacto.capitulo}</p>
              <h1 className="t-titulo text-dustyrose">{contacto.titulo}</h1>
              <p className="t-subtitulo">{contacto.subtitulo}</p>
              <p className="t-entradilla">{marca.claim}</p>
            </header>
          </FadeIn>
        </div>
      </BrandBanner>

      <FadeIn delay={0.1}>
        <div className="container-brand flex flex-col items-start gap-10 py-12 sm:py-20">
          <dl className="t-texto grid w-full grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* El WhatsApp es el canal principal de contacto: va primero. */}
            <div className="flex flex-col gap-1 border-t border-ink/15 pt-4">
              <dt className="t-etiqueta text-burgundy">WhatsApp</dt>
              <dd>
                <WhatsAppLink />
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-ink/15 pt-4">
              <dt className="t-etiqueta text-burgundy">Correo</dt>
              <dd>
                <a href={`mailto:${contacto.email}`} className="hover:text-burgundy">
                  {contacto.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-ink/15 pt-4">
              <dt className="t-etiqueta text-burgundy">Ciudad</dt>
              <dd>{contacto.ciudad}</dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-ink/15 pt-4">
              <dt className="t-etiqueta text-burgundy">Instagram</dt>
              <dd>{contacto.instagram}</dd>
            </div>
          </dl>

          <Button
            href={WHATSAPP_URL}
            variant="primary"
            externo
            ariaLabel={`${contacto.cta} por WhatsApp (se abre en otra pestaña)`}
          >
            {contacto.cta}
          </Button>
        </div>
      </FadeIn>
    </main>
  );
}
