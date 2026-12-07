import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/motion/FadeIn";
import { WHATSAPP_URL, contacto, marca } from "@/content/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Mesas de trabajo y colaboración con Linae Design, en Bogotá.",
};

export default function ContactoPage() {
  return (
    <main className="container-brand flex flex-col gap-10 py-12 sm:py-20">
      <FadeIn>
        <header className="flex flex-col gap-4">
          <p
            className="text-xs uppercase tracking-[0.2em] text-burgundy"
            style={{ fontFamily: "var(--font-subtitle)" }}
          >
            {contacto.subtitulo}
          </p>
          <h1 style={{ fontFamily: "var(--font-title)", fontSize: "var(--fs-display)" }}>
            {contacto.titulo}
          </h1>
          <p
            className="max-w-xl text-ink/70"
            style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
          >
            {marca.claim}
          </p>
        </header>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex flex-col gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:justify-between">
          <dl
            className="flex flex-col gap-4"
            style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}
          >
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Ciudad</dt>
              <dd>{contacto.ciudad}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Correo</dt>
              <dd>
                <a href={`mailto:${contacto.email}`} className="hover:text-burgundy">
                  {contacto.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">WhatsApp</dt>
              <dd>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Escribir por WhatsApp al ${contacto.telefono} (se abre en otra pestaña)`}
                  className="underline underline-offset-4 hover:text-burgundy"
                >
                  {contacto.telefono}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Instagram</dt>
              <dd>{contacto.instagram}</dd>
            </div>
          </dl>

          <div>
            <Button
              href={WHATSAPP_URL}
              variant="primary"
              externo
              ariaLabel={`${contacto.cta} por WhatsApp (se abre en otra pestaña)`}
            >
              {contacto.cta}
            </Button>
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
