"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * Loader inicial (Fase 4, item 9): el isotipo breve, solo en la primera visita
 * de la sesión. Es marcado del servidor animado por CSS (ver globals.css), así
 * que se pinta desde el primer frame sin esperar a React. Lo enciende el
 * atributo `data-intro` que pone SCRIPT_INTRO (ver IntroContext).
 */
export default function IntroLoader() {
  useLayoutEffect(() => {
    const html = document.documentElement;
    window.__linaeListo = true;
    // En desarrollo, Strict Mode devuelve <html> a los atributos del JSX y
    // borra los que puso el script: se reponen antes de pintar.
    html.setAttribute("data-js", "");
    if (window.__linaeIntro) html.setAttribute("data-intro", "");
  }, []);

  useEffect(() => {
    // Las entradas (FadeIn, RevealText) corren una sola vez. Sin esta marca,
    // CSS las repite cada vez que Next vuelve a mostrar una página guardada y
    // al ir "atrás" el contenido parpadea.
    const marcar = (e: AnimationEvent) => {
      const el = e.target;
      if (el instanceof HTMLElement && el.matches(".anim-aparecer, .anim-palabra")) {
        el.dataset.hecho = "";
      }
    };
    document.addEventListener("animationend", marcar);
    return () => document.removeEventListener("animationend", marcar);
  }, []);

  return (
    <div className="intro-loader" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/brand/linae-isotipo-badge.png"
        alt=""
        width={80}
        height={80}
        fetchPriority="high"
      />
    </div>
  );
}
