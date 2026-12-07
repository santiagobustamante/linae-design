"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Caja de prueba: valida que GSAP está cableado correctamente.
 * Se reemplaza por los efectos reales en Fase 4.
 */
export default function GsapFadeTest() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!boxRef.current) return;
    gsap.fromTo(
      boxRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <div
      ref={boxRef}
      className="rounded-md border border-ink/10 bg-paper px-6 py-4 text-sm"
      style={{ fontFamily: "var(--font-aux)" }}
    >
      Si esta caja apareció con un fade + desplazamiento suave, GSAP está
      funcionando. ✅
    </div>
  );
}
