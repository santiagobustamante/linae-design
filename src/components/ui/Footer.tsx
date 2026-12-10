import Image from "next/image";
import BrandBanner from "@/components/ui/BrandBanner";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { contacto, marca } from "@/content/site";

export default function Footer() {
  return (
    // Todo centrado sobre la trama borgoña, como el logo de la p. 10 del manual:
    // logo, frase de la marca y, debajo, las formas de contacto.
    <footer>
      <BrandBanner>
        <div className="container-brand flex flex-col items-center py-16 text-center sm:py-20">
          {/* Versión del logo para fondo borgoña: letras blancas, punto y
              "Design" en rosa polvoriento. */}
          <Image
            src="/assets/brand/linae-logotype-borgona.png"
            alt="Linae Design"
            width={188}
            height={100}
            className="h-20 w-auto sm:h-24"
          />
          <p className="t-seccion mt-5 text-[1.75rem] text-dustyrose sm:text-[2.25rem]">
            {marca.tagline}
          </p>

          {/* El WhatsApp es el canal principal: va primero y más grande. */}
          <div className="mt-10 flex flex-col items-center gap-1">
            <span className="t-etiqueta">WhatsApp</span>
            <span className="t-entradilla">
              <WhatsAppLink />
            </span>
          </div>

          {/* El resto en una línea; en el teléfono, uno debajo de otro y sin
              puntos sueltos. */}
          <ul className="t-aux mt-8 flex w-full max-w-2xl flex-col items-center border-t border-cream/25 pt-6 sm:flex-row sm:flex-wrap sm:justify-center">
            <li>
              <a
                href={`mailto:${contacto.email}`}
                className="inline-block py-1 underline-offset-4 hover:underline"
              >
                {contacto.email}
              </a>
            </li>
            {[contacto.ciudad, contacto.instagram].map((dato) => (
              <li key={dato} className="py-1">
                <span aria-hidden="true" className="mx-4 hidden text-dustyrose sm:inline">
                  ·
                </span>
                {dato}
              </li>
            ))}
          </ul>
        </div>
      </BrandBanner>
    </footer>
  );
}
