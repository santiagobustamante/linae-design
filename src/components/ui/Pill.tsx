import type { Proyecto } from "@/content/proyectos";

const categoryStyles: Record<Proyecto["categoria"], string> = {
  Branding: "bg-burgundy text-paper",
  Producto: "bg-sage text-ink",
  Investigación: "bg-dustyrose text-ink",
};

export default function Pill({ categoria }: { categoria: Proyecto["categoria"] }) {
  return (
    <span
      className={`t-etiqueta inline-flex items-center rounded-full px-3 py-1 text-[0.6875rem] ${categoryStyles[categoria]}`}
    >
      {categoria}
    </span>
  );
}
