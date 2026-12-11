import type { CSSProperties } from "react";
import { sobreMi } from "@/content/site";

/**
 * Los programas como fichas: entran una tras otra y, al señalarlas, sube una
 * cortina de su color. Sin puntero, la cortina pasa sola de una a otra.
 */
export default function Habilidades() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {sobreMi.habilidades.map((h, i) => {
        const cara = (
          <>
            <span className="t-aux">{h.area}</span>
            <span className="habilidad-sigla font-[family-name:var(--font-title)] text-[4.5rem] leading-none sm:text-[6.5rem]">
              {h.sigla}
            </span>
            <span className="flex flex-col gap-1">
              <span className="t-etiqueta text-[0.9375rem]">{h.nombre}</span>
              <span className="t-aux">{h.uso}</span>
            </span>
          </>
        );
        const caja = "flex h-full flex-col justify-between gap-5 p-4 sm:p-6";
        return (
          <li
            key={h.nombre}
            tabIndex={0}
            className="habilidad relative min-h-60 overflow-hidden rounded-sm bg-paper sm:min-h-80"
            style={{ "--i": i } as CSSProperties}
          >
            <div className={caja}>{cara}</div>
            <div aria-hidden className={`habilidad-cortina absolute inset-0 ${caja} ${h.color}`}>
              {cara}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
