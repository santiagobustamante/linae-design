"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { Proyecto } from "@/content/proyectos";

const ANCHA = "(min-width: 640px)";

function suscribir(avisar: () => void) {
  const m = window.matchMedia(ANCHA);
  m.addEventListener("change", avisar);
  return () => m.removeEventListener("change", avisar);
}

/** Una revista que se hojea: dos páginas en pantallas anchas, una en el teléfono. */
export default function Revista({ revista }: { revista: NonNullable<Proyecto["revista"]> }) {
  const { carpeta, paginas, nombre, titulo = "La revista impresa", proporcion = 1 } = revista;
  const doble = useSyncExternalStore(suscribir, () => window.matchMedia(ANCHA).matches, () => true);

  // Se guarda la página (no el pliego) para no perder el sitio al girar el teléfono.
  const [pagina, setPagina] = useState(1);
  const [giro, setGiro] = useState<1 | -1 | null>(null);
  const inicioToque = useRef<number | null>(null);

  const ultimo = doble ? Math.floor(paginas / 2) : paginas - 1;
  const pos = doble ? Math.floor(pagina / 2) : pagina - 1;

  // Las páginas que se ven en una posición: izquierda y derecha, o solo una.
  const vista = (p: number) => (doble ? [p * 2, p * 2 + 1] : [p + 1]);
  const paginaDe = (p: number) => (doble ? Math.max(1, p * 2) : p + 1);

  const pasar = (dir: 1 | -1) => {
    const destino = pos + dir;
    if (giro || destino < 0 || destino > ultimo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPagina(paginaDe(destino));
    } else {
      setGiro(dir);
    }
  };

  const terminar = () => {
    if (!giro) return;
    setPagina(paginaDe(pos + giro));
    setGiro(null);
  };

  const hoja = (n: number) =>
    n >= 1 && n <= paginas ? (
      <Image
        src={`${carpeta}/p${String(n).padStart(3, "0")}.jpg`}
        alt={`${nombre}, página ${n}`}
        fill
        loading="eager"
        className="object-cover"
        sizes="(max-width: 639px) 100vw, 50vw"
      />
    ) : null;

  const actual = vista(pos);
  const nueva = giro ? vista(pos + giro) : actual;

  // Lo que queda quieto debajo y las dos caras de la hoja que gira.
  const izquierda = giro === -1 ? nueva[0] : actual[0];
  const derecha = giro === 1 ? nueva[1] : actual[1];
  const frente = giro === 1 ? actual[doble ? 1 : 0] : giro === -1 && doble ? actual[0] : nueva[0];
  const dorso = giro === 1 ? nueva[0] : nueva[1];

  // Cerrada (portada o contraportada), la revista se centra.
  const destino = giro ? pos + giro : pos;
  const solaDerecha = doble && destino === 0;
  const solaIzquierda = doble && vista(destino)[0] === paginas;
  const visibles = actual.filter((n) => n >= 1 && n <= paginas);

  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">{titulo}</h2>
      <div
        tabIndex={0}
        role="group"
        aria-label={`${nombre}: usa las flechas para pasar las páginas`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") pasar(1);
          if (e.key === "ArrowLeft") pasar(-1);
        }}
        onPointerDown={(e) => {
          inicioToque.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (inicioToque.current === null) return;
          const recorrido = e.clientX - inicioToque.current;
          inicioToque.current = null;
          // Arrastre: hacia la izquierda avanza. Clic: según la mitad tocada.
          if (Math.abs(recorrido) > 40) {
            pasar(recorrido < 0 ? 1 : -1);
          } else {
            const caja = e.currentTarget.getBoundingClientRect();
            pasar(e.clientX > caja.left + caja.width / 2 ? 1 : -1);
          }
        }}
        className={`mx-auto w-full ${proporcion < 0.6 ? "max-w-xl" : "max-w-5xl"} cursor-pointer select-none overflow-hidden py-3 [touch-action:pan-y]`}
      >
        <div
          className={`relative w-full transition-transform duration-700 ease-out [perspective:2400px] motion-reduce:transition-none ${solaDerecha ? "-translate-x-1/4" : solaIzquierda ? "translate-x-1/4" : ""}`}
          style={{ aspectRatio: doble ? proporcion * 2 : proporcion }}
          // Antes de hidratar en un teléfono se vería a dos páginas.
          suppressHydrationWarning
        >
          {doble ? (
            <>
              <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden [&>img]:shadow-xl">{hoja(izquierda)}</div>
              <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden [&>img]:shadow-xl">{hoja(derecha)}</div>
            </>
          ) : (
            <div className="absolute inset-0">{hoja(giro === 1 ? nueva[0] : actual[0])}</div>
          )}

          {giro && (
            <div
              onAnimationEnd={terminar}
              className={`absolute inset-y-0 [transform-style:preserve-3d] ${
                !doble
                  ? `left-0 w-full origin-left ${giro === 1 ? "hoja-sale" : "hoja-entra"}`
                  : giro === 1
                    ? "right-0 w-1/2 origin-left hoja-adelante"
                    : "left-0 w-1/2 origin-right hoja-atras"
              }`}
            >
              <div className="absolute inset-0 overflow-hidden shadow-xl [backface-visibility:hidden]">{hoja(frente)}</div>
              {doble && (
                <div className="absolute inset-0 overflow-hidden shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  {hoja(dorso)}
                </div>
              )}
            </div>
          )}

          {/* El lomo. */}
          {doble && !solaDerecha && !solaIzquierda && (
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-ink/20 to-transparent" />
          )}
        </div>
      </div>

      {/* Las vecinas se cargan antes de que haga falta girar. */}
      <div className="hidden" aria-hidden>
        {[pos - 1, pos + 1]
          .filter((p) => p >= 0 && p <= ultimo)
          .flatMap(vista)
          .map((n) => (
            <div key={n}>{hoja(n)}</div>
          ))}
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-6">
        <button type="button" onClick={() => pasar(-1)} disabled={pos === 0} className="t-etiqueta cursor-pointer rounded-full border border-ink px-3 py-3 sm:px-5 disabled:cursor-default disabled:opacity-30">
          Anterior
        </button>
        <p className="t-aux min-w-20 text-center sm:min-w-24 text-ink/60" aria-live="polite">
          {visibles.join(" – ")} de {paginas}
        </p>
        <button type="button" onClick={() => pasar(1)} disabled={pos === ultimo} className="t-etiqueta cursor-pointer rounded-full border border-ink px-3 py-3 sm:px-5 disabled:cursor-default disabled:opacity-30">
          Siguiente
        </button>
      </div>
    </section>
  );
}
