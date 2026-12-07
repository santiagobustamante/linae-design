import Image from "next/image";
import { contacto, marca } from "@/content/site";

export default function Footer() {
  return (
    <footer className="container-brand flex flex-col gap-8 border-t border-ink/10 py-12 text-sm sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-4">
        {/* El logo oficial, el mismo del encabezado (nunca la marca escrita con
            una tipografía: la "æ" y el punto del logo no salen igual). */}
        <Image
          src="/assets/brand/linae-logotype-transparent.png"
          alt="Linæ Design"
          width={150}
          height={80}
          className="h-14 w-auto self-start"
        />
        <span className="text-ink/60" style={{ fontFamily: "var(--font-aux)" }}>
          {marca.tagline}
        </span>
      </div>
      <div
        className="flex flex-col gap-1 text-ink/70 sm:items-end"
        style={{ fontFamily: "var(--font-aux)" }}
      >
        <span>{contacto.ciudad}</span>
        <span>{contacto.email}</span>
        <span>{contacto.instagram}</span>
      </div>
    </footer>
  );
}
