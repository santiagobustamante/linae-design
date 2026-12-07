"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Proyecto } from "@/content/proyectos";
import Pill from "./Pill";
import { precargarPortada } from "@/components/motion/SharedImageTransition";

export default function ProjectCard({
  proyecto,
  eager = false,
}: {
  proyecto: Proyecto;
  /** Para las tarjetas visibles al abrir la página. */
  eager?: boolean;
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
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") precargar();
      }}
      onFocus={precargar}
      className="group flex flex-col gap-3"
    >
      <div data-vt-origen className="relative h-64 w-full overflow-hidden rounded-sm bg-paper">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          style={{ objectPosition: proyecto.posicionPortada }}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Pill categoria={proyecto.categoria} />
          <span className="text-xs text-ink/50" style={{ fontFamily: "var(--font-aux)" }}>
            {proyecto.anio}
          </span>
        </div>
        <h3 className="text-2xl" style={{ fontFamily: "var(--font-title)" }}>
          {proyecto.nombre}
        </h3>
        <p className="text-sm text-ink/70" style={{ fontFamily: "var(--font-aux)" }}>
          {proyecto.resumenCorto}
        </p>
      </div>
    </Link>
  );
}
