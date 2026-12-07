import { Fragment, type CSSProperties } from "react";

/**
 * Hero: reveal de titulares por palabra (Fase 4, item 3). Divide el texto en
 * líneas (por "\n") y palabras, y las anima en cascada con CSS (ver
 * globals.css). En la primera visita de la sesión espera al loader.
 * El consumidor envuelve esto en el tag (h1, p, etc.) que necesite.
 */
export default function RevealText({
  text,
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  delay?: number;
  stagger?: number;
}) {
  let indice = 0;

  return (
    <>
      {text.split("\n").map((linea, li) => (
        <Fragment key={li}>
          {/* Sin este espacio, buscadores y lectores leen las líneas pegadas. */}
          {li > 0 ? " " : null}
          <span className="linea-titular">
            {linea.split(" ").map((palabra, i, todas) => {
              const retraso = delay + indice++ * stagger;
              return (
                <Fragment key={i}>
                  <span
                    className="anim-palabra"
                    style={{ "--retraso": `${retraso}s` } as CSSProperties}
                  >
                    {palabra}
                  </span>
                  {/* El espacio va fuera del inline-block para que no se pierda. */}
                  {i < todas.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
        </Fragment>
      ))}
    </>
  );
}
