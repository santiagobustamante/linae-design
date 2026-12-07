"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import UnderlineLink from "./UnderlineLink";

const links = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [ruta, setRuta] = useState(pathname);

  // El menú se cierra al cambiar de ruta, también con atrás/adelante.
  if (ruta !== pathname) {
    setRuta(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    // relative + z-40: sin z-index, el menú móvil quedaba debajo del contenido
    // de la página y varios enlaces no se podían tocar.
    <header className="container-brand relative z-40 flex items-center justify-between py-6">
      {/* El trazo del logo en la primera visita es CSS (ver globals.css). */}
      <div className="intro-logo">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image
            src="/assets/brand/linae-logotype-transparent.png"
            alt="Linæ Design"
            width={150}
            height={80}
            loading="eager"
            className="h-12 w-auto sm:h-16"
          />
        </Link>
      </div>

      <nav className="hidden items-center gap-8 text-sm uppercase tracking-wide sm:flex">
        {links.map((link) => (
          <UnderlineLink key={link.href} href={link.href}>
            {link.label}
          </UnderlineLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 sm:hidden"
      >
        <span
          className={`h-px w-6 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
        />
        <span
          className={`h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
        />
      </button>

      <nav
        id="mobile-nav"
        inert={!open}
        className={`absolute left-0 right-0 top-full flex flex-col border-y border-ink/10 bg-cream px-6 py-4 text-sm uppercase tracking-wide shadow-xl shadow-ink/10 transition-[opacity,translate,visibility] duration-250 ease-out motion-reduce:transition-none sm:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="py-2.5"
            style={{ fontFamily: "var(--font-aux)" }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
