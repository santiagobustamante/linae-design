import type { Proyecto } from "@/content/proyectos";

const categoryStyles: Record<Proyecto["categoria"], string> = {
  Branding: "bg-burgundy text-paper",
  Producto: "bg-sage text-ink",
  Investigación: "bg-dustyrose text-ink",
};

export default function Pill({
  categoria,
  etiqueta = categoria,
}: {
  categoria: Proyecto["categoria"];
  /** Texto más preciso que la categoría; el color sigue siendo el de ella. */
  etiqueta?: string;
}) {
  return (
    <span
      className={`t-etiqueta inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-[0.6875rem] ${categoryStyles[categoria]}`}
    >
      {etiqueta}
    </span>
  );
}
