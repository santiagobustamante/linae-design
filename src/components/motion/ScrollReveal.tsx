"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Variant = "text" | "image";

/**
 * Scroll-reveal (Fase 4, item 4): fade+translate al entrar en pantalla.
 * `variant` ajusta distancia y duración: el texto es más corto y rápido, la
 * imagen más lenta y con más recorrido. La animación es CSS (ver globals.css);
 * con prefers-reduced-motion o sin JavaScript el contenido se ve siempre.
 *
 * Usa IntersectionObserver y no posiciones de scroll calculadas de antemano:
 * así sigue funcionando cuando el layout cambia (filtros de proyectos, sección
 * fijada, tipografías que cargan), que antes dejaba bloques invisibles.
 */
export default function ScrollReveal({
  children,
  variant = "text",
  className,
  inmediato = false,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Visible desde el principio, sin animación de entrada. */
  inmediato?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.reveal === "visible") return;

    const margen = Math.min(90, Math.round(window.innerHeight * 0.12));
    const observer = new IntersectionObserver(
      ([entrada]) => {
        const { bottom, height } = entrada.boundingClientRect;
        // Lo que ya quedó por encima (se llegó con el scroll a mitad de
        // página) también se muestra, para que no aparezca al volver a subir.
        const quedoArriba = height > 0 && bottom <= 0;
        if (!entrada.isIntersecting && !quedoArriba) return;
        el.dataset.reveal = "visible";
        observer.disconnect();
      },
      { rootMargin: `0px 0px -${margen}px 0px` }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={inmediato ? "visible" : "oculto"}
      data-variant={variant}
      className={className}
    >
      {children}
    </div>
  );
}
