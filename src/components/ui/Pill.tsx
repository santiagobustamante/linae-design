import type { Proyecto } from "@/content/proyectos";

const categoryStyles: Record<Proyecto["categoria"], string> = {
  Branding: "bg-burgundy text-paper",
  Producto: "bg-sage text-ink",
  Investigación: "bg-dustyrose text-ink",
};

export default function Pill({ categoria }: { categoria: Proyecto["categoria"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs uppercase tracking-wide ${categoryStyles[categoria]}`}
      style={{ fontFamily: "var(--font-subtitle)" }}
    >
      {categoria}
    </span>
  );
}
