import Image from "next/image";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { contacto } from "@/content/site";

export default function Footer() {
  return (
    // Sobre borgoña liso, sin trama: la marca a un lado y las formas de contacto
    // al otro. Los bordes se alinean con los del contenido.
    <footer>
      <div className="bg-burgundy text-cream">
        <div className="container-brand flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <div className="flex flex-col items-start gap-4">
            {/* Versión del logo para fondo borgoña: letras blancas, punto y
                "Design" en rosa polvoriento. */}
            <Image
              src="/assets/brand/linae-logotype-borgona.png"
              alt="Linae Design"
              width={188}
              height={100}
              className="h-14 w-auto sm:h-16"
            />
            {/* La red social va con la marca, aparte de la ubicación. */}
            <a
              href={`https://www.instagram.com/${contacto.instagram.slice(1)}/`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${contacto.instagram} (se abre en otra pestaña)`}
              className="t-aux -my-1 py-1 text-dustyrose underline-offset-4 hover:underline"
            >
              {contacto.instagram}
            </a>
          </div>

          <ul className="t-aux flex flex-col items-start gap-1.5">
            <li>
              <a href={`mailto:${contacto.email}`} className="underline-offset-4 hover:underline">
                {contacto.email}
              </a>
            </li>
            <li>
              <span className="text-dustyrose">WhatsApp</span> <WhatsAppLink />
            </li>
            <li>{contacto.ciudad}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
