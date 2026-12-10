import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Banner de marca a todo el ancho: la trama borgoña del Brand Book como
 * separador de capítulo (p. 26 y 32–34). La trama va tal cual —sin desenfoque,
 * filtros ni cambios de color— y se recorta sin deformarla. Encima solo va el
 * texto: la æ gigante de fondo se quitó porque competía con la cita.
 */
export default function BrandBanner({
  prioridad = false,
  children,
}: {
  /** Se ve al abrir la página: la trama no se carga en diferido. */
  prioridad?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden bg-burgundy text-cream">
      {/* En el teléfono el banner es alto y la trama (2:1) se amplía para
          cubrirlo: por eso se pide más ancha que la pantalla. */}
      <Image
        src="/assets/brand/textura-burgundy.jpg"
        alt=""
        fill
        sizes="(max-width: 639px) 250vw, 100vw"
        loading={prioridad ? "eager" : "lazy"}
        className="-z-10 object-cover"
      />
      {children}
    </div>
  );
}
