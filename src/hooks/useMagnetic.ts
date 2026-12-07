"use client";

import { useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Botones magnéticos (Fase 4, item 10): el elemento se desplaza levemente
 * hacia el cursor dentro de su propio área. Solo con mouse y sin
 * prefers-reduced-motion. El suavizado de ida y de vuelta lo da la
 * transición CSS `transition-transform` que debe traer la clase del elemento.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);
  const reduced = usePrefersReducedMotion();

  const onPointerMove = (e: React.PointerEvent) => {
    const el = ref.current;
    // En touch, el "hover" emulado dejaba el botón corrido después del toque.
    if (reduced || !el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    // Se descuenta el desplazamiento ya aplicado para medir desde el sitio
    // real del botón; sin esto el efecto se perseguía a sí mismo y temblaba.
    const { m41, m42 } = new DOMMatrix(getComputedStyle(el).transform);
    const x = e.clientX - (rect.left - m41 + rect.width / 2);
    const y = e.clientY - (rect.top - m42 + rect.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onPointerLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return { ref, onPointerMove, onPointerLeave };
}
