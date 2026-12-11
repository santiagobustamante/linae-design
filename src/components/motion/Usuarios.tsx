"use client";

import { useState } from "react";
import Usuario from "@/components/ui/Usuario";
import type { Usuario as Datos } from "@/content/proyectos";

/** Un perfil, o pestañas para elegir entre varios. */
export default function Usuarios({ usuarios }: { usuarios: Datos[] }) {
  const [activo, setActivo] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      {usuarios.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {usuarios.map((u, i) => (
            <button
              key={u.nombre}
              type="button"
              aria-pressed={i === activo}
              onClick={() => setActivo(i)}
              className="t-etiqueta cursor-pointer rounded-full border border-ink px-5 py-3 transition-colors aria-pressed:border-burgundy aria-pressed:bg-burgundy aria-pressed:text-cream"
            >
              {u.nombre}
            </button>
          ))}
        </div>
      )}
      <div key={usuarios[activo].nombre} className="anim-momento">
        <Usuario usuario={usuarios[activo]} />
      </div>
    </div>
  );
}
