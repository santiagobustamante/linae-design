"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** Lleva a otro sitio o app (WhatsApp, por ejemplo): se abre en otra pestaña. */
  externo?: boolean;
  /** Nombre para lectores de pantalla, si el texto del botón no basta. */
  ariaLabel?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  externo = false,
  ariaLabel,
}: ButtonProps) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic<HTMLAnchorElement>();

  const base =
    "t-etiqueta inline-flex items-center justify-center rounded-full px-7 py-3.5 transition-[background-color,color,transform] duration-200 ease-out";
  const styles =
    variant === "primary"
      ? "bg-burgundy text-paper hover:bg-ink"
      : "border border-ink text-ink hover:bg-ink hover:text-paper";

  return (
    <Link
      ref={ref}
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`${base} ${styles}`}
    >
      {children}
    </Link>
  );
}
