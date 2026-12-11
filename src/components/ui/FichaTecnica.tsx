import Image from "next/image";
import type { Proyecto } from "@/content/proyectos";

/** La ficha armada como una lámina: vistas del plano, medidas y materiales. */
export default function FichaTecnica({
  titulo,
  claves,
  planos,
}: {
  titulo: string;
  claves: Proyecto["claves"];
  planos: NonNullable<Proyecto["planos"]>;
}) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">{planos.titulo ?? titulo}</h2>
      <div className="grid gap-px overflow-hidden rounded-sm border border-ink/20 bg-ink/20 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-px">
          <ul className="grid grid-cols-2 gap-px sm:grid-cols-4 lg:grid-cols-2">
            {planos.vistas.map((v) => (
              <li key={v.rotulo} className="flex flex-col gap-3 bg-paper p-4">
                <span className="t-etiqueta text-ink/50">{v.rotulo}</span>
                <span className="relative block h-44 sm:h-56">
                  <Image src={v.src} alt={v.alt} fill className="object-contain" sizes="(max-width: 640px) 50vw, 25vw" />
                </span>
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-3 gap-px">
            {planos.medidas.map((m) => (
              <div key={m.rotulo} className="flex flex-col items-center bg-burgundy p-4 text-cream">
                <dt className="t-etiqueta order-2">{m.rotulo}</dt>
                <dd className="t-subtitulo">{m.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-px">
          <dl className="flex grow flex-col justify-between bg-paper px-5">
            {(planos.claves ?? claves).map((c) => (
              <div key={c.titulo} className="flex flex-col gap-1 border-t border-ink/15 py-4 first:border-t-0">
                <dt className="t-etiqueta text-burgundy">{c.titulo}</dt>
                <dd className="t-aux text-ink/75">{c.texto}</dd>
              </div>
            ))}
          </dl>
          <a href={planos.completo} target="_blank" rel="noreferrer" className="t-etiqueta bg-paper p-4 underline underline-offset-4">
            {planos.enlace ?? "Ver el plano completo de Fusion"}
          </a>
        </div>
      </div>
    </section>
  );
}
