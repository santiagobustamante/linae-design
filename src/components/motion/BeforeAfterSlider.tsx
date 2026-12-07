"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";

const limitar = (n: number) => Math.min(100, Math.max(0, n));

const PASOS_TECLADO: Record<string, number> = {
  ArrowLeft: -5,
  ArrowDown: -5,
  ArrowRight: 5,
  ArrowUp: 5,
  Home: -100,
  End: 100,
};

/**
 * Slider antes/después (Fase 4, item 5): arrastrable con mouse, touch y
 * teclado (flechas). No depende de animación automática, así que no hay
 * nada que ajustar para prefers-reduced-motion.
 *
 * En touch, un gesto vertical sigue desplazando la página (`touch-pan-y`): el
 * divisor solo se mueve con arrastre horizontal o con un toque.
 */
export default function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const gestoRef = useRef<{ id: number; x: number; y: number; arrastrando: boolean } | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(limitar(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const conMouse = e.pointerType === "mouse";
    gestoRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, arrastrando: conMouse };
    if (!conMouse) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const gesto = gestoRef.current;
    if (!gesto || gesto.id !== e.pointerId) return;
    if (!gesto.arrastrando) {
      const dx = Math.abs(e.clientX - gesto.x);
      if (dx < 6 || dx < Math.abs(e.clientY - gesto.y)) return;
      gesto.arrastrando = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    // Un toque sin arrastre también mueve el divisor.
    if (gestoRef.current && !gestoRef.current.arrastrando) updateFromClientX(e.clientX);
    gestoRef.current = null;
  };

  const onPointerCancel = () => {
    gestoRef.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const paso = PASOS_TECLADO[e.key];
    if (paso === undefined) return;
    e.preventDefault();
    setPos((p) => limitar(p + paso));
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={containerRef}
        className="relative mx-auto aspect-[1046/1504] w-full max-w-md cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-sm bg-paper"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {/* draggable={false}: si no, el navegador arrastra la foto y corta el gesto. */}
        <Image
          src={after}
          alt={afterAlt}
          fill
          draggable={false}
          className="object-contain"
          sizes="(max-width: 480px) 100vw, 448px"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image
            src={before}
            alt={beforeAlt}
            fill
            draggable={false}
            className="object-contain"
            sizes="(max-width: 480px) 100vw, 448px"
          />
        </div>
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-paper"
          style={{ left: `calc(${pos}% - 1px)` }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Comparar boceto y resultado final"
            aria-valuenow={Math.round(pos)}
            aria-valuemin={0}
            aria-valuemax={100}
            onKeyDown={onKeyDown}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-paper text-ink shadow-md focus:outline-2 focus:outline-burgundy"
          >
            ↔
          </div>
        </div>
      </div>
      <div
        className="mx-auto flex w-full max-w-md justify-between text-xs uppercase tracking-wide text-ink/50"
        style={{ fontFamily: "var(--font-aux)" }}
      >
        <span>Boceto</span>
        <span>Resultado final</span>
      </div>
    </div>
  );
}
