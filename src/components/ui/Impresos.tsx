import Image from "next/image";
import type { Imagen } from "@/content/proyectos";

/** El pendón y la cenefa que se imprimieron para presentar el proyecto. */
export default function Impresos({ imagenes: [pendon, cenefa] }: { imagenes: Imagen[] }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">Piezas impresas</h2>
      {[cenefa, pendon].map((img, i) => (
        <div
          key={img.src}
          className={`relative w-full overflow-hidden rounded-sm ${i === 1 ? "mx-auto max-w-md" : ""}`}
          style={{ aspectRatio: img.proporcion }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover"
            sizes={i === 1 ? "(max-width: 639px) 100vw, 448px" : "100vw"}
          />
        </div>
      ))}
    </section>
  );
}
