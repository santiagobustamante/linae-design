import Image from "next/image";
import VideoSilencioso from "@/components/ui/VideoSilencioso";
import type { Presentacion as Datos } from "@/content/proyectos";

/** Con video, la foto y el clip a la misma altura; sin él, las fotos en grande. */
export default function Presentacion({ presentacion }: { presentacion: Datos }) {
  const { foto, video, fotos = [] } = presentacion;

  if (!video) {
    return (
      <section className="flex flex-col gap-5">
        <h2 className="t-subtitulo text-burgundy">La presentación</h2>
        {[foto, ...fotos].map((f) => (
          <div key={f.src} className="relative w-full overflow-hidden rounded-sm" style={{ aspectRatio: f.proporcion }}>
            <Image src={f.src} alt={f.alt} fill className="object-cover" sizes="100vw" />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">La presentación</h2>
      {/* Las columnas guardan la razón entre 3:4 y 9:16, así quedan igual de altas. */}
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-[4fr_3fr]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
          <Image src={foto.src} alt={foto.alt} fill className="object-cover" sizes="(max-width: 639px) 100vw, 512px" />
        </div>
        <div className="relative aspect-[9/16] overflow-hidden rounded-sm">
          <VideoSilencioso src={video.src} portada={video.portada} descripcion={video.alt} />
        </div>
      </div>
    </section>
  );
}
