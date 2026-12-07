"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);
// En móvil, mostrar u ocultar la barra de direcciones dispara "resize" en pleno
// scroll; recalcular el pin ahí dejaba el scroll trabado en varios celulares.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Sección pinned con scroll horizontal (Fase 4, item 8), aplicada al
 * timeline de proceso de un proyecto. Con prefers-reduced-motion cae a una
 * lista vertical estática, sin pin.
 */
export default function ProcesoPinned({ pasos }: { pasos: string[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // useLayoutEffect: el espacio del pin tiene que existir antes de pintar y
  // antes de que el navegador restaure el scroll al volver "atrás".
  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const tactil = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const distancia = () => Math.max(0, track.scrollWidth - section.offsetWidth);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -distancia(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distancia()}`,
            // En escritorio Lenis ya suaviza el scroll: sumarle un `scrub` en
            // segundos hacía llegar tarde las tarjetas y la sección se soltaba
            // antes de mostrar la última.
            scrub: tactil ? 0.4 : true,
            pin: true,
            // Con el pinType por defecto, pinSpacing no reservaba el alto del
            // recorrido horizontal y lo siguiente avanzaba por debajo.
            pinType: "fixed",
            pinSpacing: true,
            anticipatePin: tactil ? 1 : 0,
            // Al cambiar el ancho (girar el teléfono) GSAP vuelve a medir.
            invalidateOnRefresh: true,
          },
        }
      );
    });

    // Las tipografías cambian la altura de lo que hay encima de la sección.
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <div className="container-brand flex flex-col gap-6 py-12">
        <h2
          className="text-xs uppercase tracking-[0.2em] text-burgundy"
          style={{ fontFamily: "var(--font-subtitle)" }}
        >
          Proceso
        </h2>
        {pasos.map((paso, i) => (
          <div key={paso} className="flex gap-4 border-t border-ink/10 pt-4">
            <span className="text-xs text-ink/40">{String(i + 1).padStart(2, "0")}</span>
            <p style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}>{paso}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="relative h-screen overflow-hidden">
      {/* mx-auto solo actúa en pantallas tan anchas que todo cabe sin recorrido. */}
      <div ref={trackRef} className="mx-auto flex h-full w-max items-center gap-8 pl-[var(--gutter)]">
        <h2
          className="w-[40vw] max-w-sm flex-shrink-0 text-xs uppercase tracking-[0.2em] text-burgundy sm:w-[30vw]"
          style={{ fontFamily: "var(--font-subtitle)" }}
        >
          Proceso
        </h2>
        {pasos.map((paso, i) => (
          <div
            key={paso}
            className="flex h-64 w-[80vw] max-w-md flex-shrink-0 flex-col justify-between rounded-sm border border-ink/10 bg-paper p-8 sm:w-[46vw]"
          >
            <span className="text-5xl text-burgundy" style={{ fontFamily: "var(--font-title)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p style={{ fontFamily: "var(--font-aux)", fontSize: "var(--fs-body)" }}>{paso}</p>
          </div>
        ))}
        <div className="w-[var(--gutter)] flex-shrink-0" />
      </div>
    </div>
  );
}
