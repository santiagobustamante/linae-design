"use client";

import { useEffect, useState } from "react";
import type { Proyecto } from "@/content/proyectos";

const FORMA = "absolute transition-colors duration-700 motion-reduce:transition-none";

/** La marca de la agencia, viva: cambia de color y alterna logo e isotipo. */
export default function Agencia({ agencia }: { agencia: NonNullable<Proyecto["agencia"]> }) {
  const { nombre, texto, logo, isotipo, combinaciones } = agencia;
  const [color, setColor] = useState(0);
  const [soloIsotipo, setSoloIsotipo] = useState(true);
  const [tocada, setTocada] = useState(false);
  const { fondo, tinta, apoyo } = combinaciones[color];

  // Se presenta sola hasta que alguien la maneja.
  useEffect(() => {
    if (tocada || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paso = 0;
    const reloj = setInterval(() => {
      paso += 1;
      setSoloIsotipo(paso % 2 === 0);
      if (paso % 2 === 0) setColor((c) => (c + 1) % combinaciones.length);
    }, 2400);
    return () => clearInterval(reloj);
  }, [tocada, combinaciones.length]);

  const marca = (archivo: { src: string; proporcion: number }, visible: boolean, ancho: string) => (
    <span
      aria-hidden
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out motion-reduce:transition-none ${ancho} ${visible ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      style={{
        aspectRatio: archivo.proporcion,
        backgroundColor: tinta,
        maskImage: `url(${archivo.src})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="t-subtitulo text-burgundy">{nombre}, la agencia</h2>
        <p className="t-texto max-w-2xl">{texto}</p>
      </div>

      <div
        role="img"
        aria-label={`${soloIsotipo ? "Isotipo" : "Logo"} de ${nombre}`}
        className="relative aspect-[4/3] overflow-hidden rounded-sm transition-colors duration-700 sm:aspect-[16/7] motion-reduce:transition-none"
        style={{ backgroundColor: fondo }}
      >
        <span className={`${FORMA} -top-[10%] left-[6%] h-[48%] w-[13%] rounded-b-full`} style={{ backgroundColor: apoyo }} />
        <span className={`${FORMA} top-[6%] left-[11%] aspect-square w-[14%] rounded-full opacity-30`} style={{ backgroundColor: tinta }} />
        <span className={`${FORMA} right-0 bottom-[8%] h-[16%] w-[24%] rounded-l-full`} style={{ backgroundColor: apoyo }} />
        <span className={`${FORMA} right-[8%] -bottom-[6%] aspect-square w-[12%] rounded-full opacity-30`} style={{ backgroundColor: tinta }} />
        <span
          className="absolute bottom-[14%] left-[16%] aspect-square w-[9%] animate-[spin_24s_linear_infinite] rounded-full motion-reduce:animate-none"
          style={{ backgroundImage: `repeating-linear-gradient(45deg, ${tinta} 0 1px, transparent 1px 5px)` }}
        />
        {marca(isotipo, soloIsotipo, "w-[28%] sm:w-[17%]")}
        {marca(logo, !soloIsotipo, "w-[70%] sm:w-[48%]")}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {[true, false].map((iso) => (
            <button
              key={String(iso)}
              type="button"
              aria-pressed={soloIsotipo === iso}
              onClick={() => { setTocada(true); setSoloIsotipo(iso); }}
              className="t-etiqueta cursor-pointer rounded-full border border-ink px-5 py-3 transition-colors aria-pressed:border-burgundy aria-pressed:bg-burgundy aria-pressed:text-cream"
            >
              {iso ? "Isotipo" : "Logo"}
            </button>
          ))}
        </div>
        <ul className="flex flex-wrap gap-3" aria-label="Paleta de color">
          {combinaciones.map((c, i) => (
            <li key={c.fondo}>
              <button
                type="button"
                aria-pressed={i === color}
                aria-label={`Color ${c.fondo}`}
                onClick={() => { setTocada(true); setColor(i); }}
                className="flex cursor-pointer"
              >
                <span
                  className={`size-11 rounded-full border border-ink/15 transition-transform motion-reduce:transition-none ${i === color ? "scale-110 ring-2 ring-burgundy ring-offset-2" : ""}`}
                  style={{ backgroundColor: c.fondo }}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
