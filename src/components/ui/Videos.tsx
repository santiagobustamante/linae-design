import VideoSilencioso from "@/components/ui/VideoSilencioso";
import type { Proyecto } from "@/content/proyectos";

/** Clips verticales en fila, cada uno con su título. */
export default function Videos({ videos }: { videos: NonNullable<Proyecto["videos"]> }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="t-subtitulo text-burgundy">En video</h2>
      <ul className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        {videos.map((v) => (
          <li key={v.src} className="flex flex-col gap-2">
            <div className="relative aspect-[9/16] overflow-hidden rounded-sm">
              <VideoSilencioso src={v.src} portada={v.portada} descripcion={v.alt} />
            </div>
            <p className="t-aux text-ink/60">{v.titulo}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
