"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Video corto de proceso, sin sonido y en bucle. Solo corre mientras está a la
 * vista; con movimiento reducido se queda en la portada hasta que lo pidan. El
 * botón lo detiene (un bucle de más de 5 s debe poder pausarse).
 */
export default function VideoSilencioso({
  src,
  portada,
  descripcion,
}: {
  src: string;
  portada: string;
  descripcion: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const reducir = usePrefersReducedMotion();
  const [eleccion, setEleccion] = useState<boolean | null>(null);
  const [corriendo, setCorriendo] = useState(false);
  const activo = eleccion ?? !reducir;

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    // React no siempre deja `muted` puesto a tiempo, y sin él no hay reproducción
    // automática.
    el.muted = true;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting && activo) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.3 }
    );
    observador.observe(el);
    // La página puede quedar oculta sin desmontarse: hay que pausar aquí.
    return () => {
      observador.disconnect();
      el.pause();
    };
  }, [activo]);

  const alternar = () => {
    const el = video.current;
    if (!el) return;
    setEleccion(el.paused);
    // Dentro del toque: el ahorro de batería del iPhone bloquea todo lo demás.
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={video}
        src={src}
        poster={portada}
        muted
        loop
        playsInline
        preload="none"
        aria-label={descripcion}
        onPlay={() => setCorriendo(true)}
        onPause={() => setCorriendo(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={alternar}
        aria-label={corriendo ? "Pausar video" : "Reproducir video"}
        className="absolute right-1 bottom-1 grid h-11 w-11 cursor-pointer place-items-center"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink/60 text-cream">
          <svg viewBox="0 0 12 12" aria-hidden="true" className="h-3 w-3 fill-current">
            {corriendo ? <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" /> : <path d="M3 1.5 10.5 6 3 10.5z" />}
          </svg>
        </span>
      </button>
    </>
  );
}
