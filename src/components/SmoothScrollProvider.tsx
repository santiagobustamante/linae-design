"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<{ current: Lenis | null }>({ current: null });

/** Ref con la instancia de Lenis activa (`.current` es null si aún no existe
 * o si prefers-reduced-motion la desactivó). Es un ref y no un estado:
 * ningún consumidor necesita re-renderizarse cuando Lenis queda listo, solo
 * leer el valor vigente en ese momento (ver PageCurtain). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Smooth scroll global (Lenis) sincronizado con GSAP ScrollTrigger.
 * Respeta prefers-reduced-motion: si está activo, no se instancia Lenis y
 * el scroll nativo del navegador queda intacto. Tampoco se instancia en
 * touch (solo con ratón o trackpad: `hover: hover` y `pointer: fine`): el
 * scroll por inercia nativo del teléfono/tablet ya es fluido, y una capa de JS reinterpretando cada
 * gesto de touch encima solo agrega riesgo de que se sienta pesado o con
 * lag en hardware más limitado — exactamente lo que un smooth-scroll de
 * escritorio no debería causar.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || isTouchDevice) return;

    const instance = new Lenis();
    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}
