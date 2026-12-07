import Image from "next/image";
import type { ReactNode } from "react";

const textures = {
  sage: "/assets/brand/textura-sage.jpg",
  burgundy: "/assets/brand/textura-burgundy.jpg",
} as const;

/**
 * Trama/textura de marca (Brand Book, cap. 2): uso exclusivo como fondo de
 * baja frecuencia visual en soportes editoriales/secciones grandes — nunca
 * como elemento protagonista. Opacidad baja a propósito.
 */
export default function BrandTexture({
  variant,
  children,
}: {
  variant: keyof typeof textures;
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <Image
        src={textures[variant]}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, 50vw"
        className="object-cover opacity-15"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
