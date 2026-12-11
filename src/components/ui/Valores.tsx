import type { Proyecto } from "@/content/proyectos";

/** Los valores de la marca, cada uno con su color, que se levantan al señalarlos. */
export default function Valores({ valores }: { valores: NonNullable<Proyecto["valores"]> }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">Valores de marca</h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {valores.map((v) => (
          <li
            key={v.titulo}
            className="flex min-h-52 flex-col justify-between gap-6 rounded-lg p-5 text-paper transition-transform duration-300 ease-out hover:-translate-y-2 motion-reduce:transition-none"
            style={{ backgroundColor: v.color }}
          >
            <h3 className="t-seccion" style={{ fontSize: "1.875rem" }}>{v.titulo}</h3>
            <p className="t-texto text-base">{v.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
