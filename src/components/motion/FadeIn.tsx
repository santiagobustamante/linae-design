import type { CSSProperties, ReactNode } from "react";

/**
 * Entrada (fade + subida) para lo que se ve al abrir una página. Es una
 * animación CSS (ver globals.css): arranca con el primer pintado, sin esperar a
 * React, y en la primera visita de la sesión espera a que termine el loader.
 * Para contenido que entra al hacer scroll, usar ScrollReveal.
 */
export default function FadeIn({
  children,
  delay = 0,
  y = 16,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <div
      className={className ? `anim-aparecer ${className}` : "anim-aparecer"}
      style={{ "--retraso": `${delay}s`, "--dy": `${y}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}
