import { getImageProps } from "next/image";

/**
 * "Imagen compartida" (Fase 4, item 6): lo común entre la tarjeta
 * (ProjectCard), la portada del proyecto y PageCurtain, que dispara la
 * transición. La tarjeta marca su imagen con `data-vt-origen` y la portada con
 * `data-vt-destino={slug}`; las dos reciben el mismo view-transition-name solo
 * mientras dura la navegación, y el navegador hace el resto.
 */
export const NOMBRE_VT = "proyecto-media";

/** La portada no pasa de 48rem de ancho. La precarga y el hero usan el mismo
 * valor para pedir el mismo archivo. */
export const SIZES_PORTADA = "(max-width: 768px) 100vw, 768px";

const yaPedidas = new Set<string>();

/** Pide la portada grande antes del clic, para que no llegue en blanco. Una
 * sola vez por portada: pesa decenas de KB, pero no hace falta repetirla. */
export function precargarPortada(src: string) {
  if (yaPedidas.has(src)) return;
  yaPedidas.add(src);
  const { props } = getImageProps({ src, alt: "", fill: true, sizes: SIZES_PORTADA });
  const img = new window.Image();
  img.sizes = SIZES_PORTADA;
  if (props.srcSet) img.srcset = props.srcSet;
  else img.src = props.src;
}

/** `true` cuando la imagen del contenedor está decodificada; `false` si falla o
 * no llega en `ms`. */
export function imagenLista(contenedor: HTMLElement, ms: number): Promise<boolean> {
  const img = contenedor.querySelector("img");
  if (!img) return Promise.resolve(false);
  return Promise.race([
    img.decode().then(
      () => true,
      () => false
    ),
    new Promise<boolean>((resolve) => setTimeout(() => resolve(false), ms)),
  ]);
}
