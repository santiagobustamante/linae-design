"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Proyecto } from "@/content/proyectos";
import Pill from "./Pill";
import { precargarPortada } from "@/components/motion/SharedImageTransition";

export default function ProjectCard({
  proyecto,
  eager = false,
  grande = false,
  copia = false,
}: {
  proyecto: Proyecto;
  /** Para las tarjetas visibles al abrir la página. */
  eager?: boolean;
  /** Las tarjetas destacadas de la rejilla, más altas. */
  grande?: boolean;
  /** Repetida por la cinta del inicio: se puede tocar, pero el teclado la salta. */
  copia?: boolean;
}) {
  const hero = proyecto.imagenPortada ?? proyecto.imagenes[0];
  const enlace = useRef<HTMLAnchorElement>(null);
  const precargar = () => precargarPortada(hero.src);

  // Con el dedo no hay un "pasar el mouse" antes del toque. La portada se pide
  // apenas la tarjeta se acerca a la pantalla (pesa poco), y así el clic la
  // encuentra lista y la imagen vuela en vez de fundirse.
  useEffect(() => {
    const el = enlace.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;

    let espera: number | undefined;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        observador.disconnect();
        // Sin prisa: que no compita con la carga de la propia página.
        espera = window.setTimeout(() => precargarPortada(hero.src), 500);
      },
      { rootMargin: "200px" }
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      window.clearTimeout(espera);
    };
  }, [hero.src]);

  return (
    <Link
      ref={enlace}
      href={`/proyectos/${proyecto.slug}`}
      data-vt-slug={proyecto.slug}
      tabIndex={copia ? -1 : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") precargar();
      }}
      // La tarjeta se inclina hacia donde está el puntero.
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const caja = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", String((e.clientX - caja.left) / caja.width - 0.5));
        e.currentTarget.style.setProperty("--my", String((e.clientY - caja.top) / caja.height - 0.5));
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--mx");
        e.currentTarget.style.removeProperty("--my");
      }}
      onFocus={precargar}
      className="tarjeta group flex h-full flex-col gap-3"
    >
      {/* El color del escenario va por fuera de la imagen: así a la página del
          proyecto viaja solo el objeto, sin recuadro. */}
      <div
        className={`tarjeta-media relative ${proyecto.escenario ? "tarjeta-escenario overflow-hidden rounded-sm" : ""}`}
        style={{ "--escenario": proyecto.escenario } as CSSProperties}
      >
        <div
          data-vt-origen
          className={`relative w-full overflow-hidden rounded-sm ${grande ? "h-72 lg:h-[26rem]" : "h-64 lg:h-80"} ${proyecto.tarjetaContenida ? "" : "bg-paper"}`}
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            loading={eager ? "eager" : "lazy"}
            className={`${proyecto.tarjetaContenida ? "object-contain p-5 group-hover:scale-105" : "object-cover group-hover:scale-110"} transition-transform duration-700 ease-out motion-reduce:transition-none`}
            style={{ objectPosition: proyecto.posicionPortada }}
            sizes={grande ? "(max-width: 639px) 100vw, 50vw" : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"}
          />
        </div>
        {proyecto.asomo && (
          <div aria-hidden className="tarjeta-asomo pointer-events-none absolute inset-0 overflow-hidden rounded-sm">
            <Image src={proyecto.asomo} alt="" fill loading="lazy" className="object-cover" sizes="(max-width: 639px) 100vw, 50vw" />
          </div>
        )}
        <span aria-hidden className="t-etiqueta absolute bottom-3 right-3 translate-y-2 rounded-full bg-ink px-4 py-2 text-paper opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
          Ver proyecto →
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Pill categoria={proyecto.categoria} etiqueta={proyecto.etiqueta} />
          <span className="t-aux text-ink/60">
            {proyecto.anio}
          </span>
        </div>
        <h3 className={`t-seccion ${grande ? "text-[2.25rem]" : "text-[1.75rem]"} transition-colors group-hover:text-burgundy`}>
          {proyecto.nombre}
        </h3>
        <p className="t-texto text-base text-ink/75">
          {proyecto.resumenCorto}
        </p>
      </div>
    </Link>
  );
}
