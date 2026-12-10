import ScrollReveal from "@/components/motion/ScrollReveal";

/**
 * Los pasos de un proyecto como índice numerado: el título a un lado y los pasos
 * en filas separadas por filetes, sobre la misma crema de la página. Reemplaza
 * las tarjetas con desplazamiento horizontal.
 */
export default function Proceso({ pasos }: { pasos: string[] }) {
  return (
    <section aria-labelledby="proceso" className="container-brand py-4 sm:py-8">
      <ScrollReveal variant="text">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
          <h2 id="proceso" className="t-subtitulo text-burgundy lg:pt-6">
            Proceso
          </h2>
          <ol className="border-b border-burgundy/25">
            {pasos.map((paso, i) => (
              <li
                key={paso}
                className="flex items-baseline gap-5 border-t border-burgundy/25 py-5 sm:gap-8 sm:py-6"
              >
                {/* El orden ya lo anuncia la lista: el número es visual. */}
                <span
                  aria-hidden="true"
                  className="w-10 shrink-0 text-3xl leading-none text-burgundy"
                  style={{ fontFamily: "var(--font-title)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="t-texto">{paso}</p>
              </li>
            ))}
          </ol>
        </div>
      </ScrollReveal>
    </section>
  );
}
