"use client";

import { startTransition, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "@/components/SmoothScrollProvider";
import { NOMBRE_VT, imagenLista } from "./SharedImageTransition";

/** Si la página nueva no llega en este tiempo, se navega sin animación. */
const MAX_ESPERA_MS = 1500;

/**
 * Transiciones de página (Fase 4, items 2 y 6): la cortina de marca tapa la
 * página actual y descubre la nueva, y la imagen de la tarjeta viaja hasta la
 * portada del proyecto.
 *
 * Usa la View Transitions API: el navegador congela la página actual, Next
 * navega por debajo y la animación es CSS (ver globals.css). Así la cortina
 * cubre la página VIEJA; animar un overlay al cambiar `pathname` la subía
 * cuando la nueva ya estaba a la vista.
 *
 * Los clics se interceptan en captura (`Link` respeta `defaultPrevented`) y se
 * navega desde aquí. Atrás/adelante del navegador no se animan: así se recupera
 * la posición de scroll al instante. Sin soporte del navegador o con
 * prefers-reduced-motion, la navegación es la normal.
 */
export default function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useLenis();
  const rutaAnterior = useRef(pathname);
  const porHistorial = useRef(false);
  const alLlegar = useRef<(() => void) | null>(null);
  const turno = useRef(0);

  useEffect(() => {
    const onPopState = () => {
      porHistorial.current = true;
      lenisRef.current?.reset();
    };
    // En captura: tiene que correr antes de que el router re-renderice.
    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, [lenisRef]);

  // La página nueva ya está en el DOM.
  useLayoutEffect(() => {
    if (rutaAnterior.current === pathname) return;
    rutaAnterior.current = pathname;
    if (porHistorial.current) porHistorial.current = false;
    else window.scrollTo(0, 0);
    // El alto de la página cambió: Lenis lo vuelve a medir en el próximo frame.
    requestAnimationFrame(() => lenisRef.current?.resize());
    alLlegar.current?.();
    alLlegar.current = null;
  }, [pathname, lenisRef]);

  useEffect(() => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");

    const transicionar = (enlace: HTMLAnchorElement, destino: string) => {
      const html = document.documentElement;
      const mio = ++turno.current;
      const slug = enlace.dataset.vtSlug;
      const origen = slug ? enlace.querySelector<HTMLElement>("[data-vt-origen]") : null;
      let portada: HTMLElement | undefined;

      html.dataset.transicion = "pagina";
      if (origen) {
        origen.style.viewTransitionName = NOMBRE_VT;
        // La imagen que viaja parte con el mismo encuadre de la tarjeta y, si
        // el mouse la tiene ampliada, con esa escala: así no da un salto.
        const img = origen.querySelector("img");
        if (img) {
          const { scale, objectPosition } = getComputedStyle(img);
          html.style.setProperty("--vt-zoom", scale);
          html.style.setProperty("--vt-posicion", objectPosition);
        }
      }

      const vt = document.startViewTransition(async () => {
        const llegada = new Promise<void>((resolve) => {
          alLlegar.current = resolve;
          setTimeout(resolve, MAX_ESPERA_MS);
        });
        startTransition(() => router.push(destino));
        await llegada;
        if (origen) origen.style.viewTransitionName = "";
        if (!slug) return;
        // Next conserva páginas ocultas en el DOM: solo vale la visible.
        portada = Array.from(
          document.querySelectorAll<HTMLElement>(`[data-vt-destino="${slug}"]`)
        ).find((el) => el.getClientRects().length > 0);
        if (!portada) return;
        portada.style.viewTransitionName = NOMBRE_VT;
        // Sin la imagen grande lista no hay a qué volar: la tarjeta se funde.
        if (!(await imagenLista(portada, 400))) portada.style.viewTransitionName = "";
      });

      const limite = window.setTimeout(() => vt.skipTransition(), MAX_ESPERA_MS);
      vt.updateCallbackDone.finally(() => window.clearTimeout(limite));
      vt.ready.catch(() => {}); // se rechaza si la transición se salta
      vt.finished.finally(() => {
        if (origen) origen.style.viewTransitionName = "";
        if (portada) portada.style.viewTransitionName = "";
        if (turno.current !== mio) return;
        delete html.dataset.transicion;
        html.style.removeProperty("--vt-zoom");
        html.style.removeProperty("--vt-posicion");
      });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const enlace = (e.target as Element | null)?.closest?.("a[href]");
      if (!(enlace instanceof HTMLAnchorElement)) return;
      if ((enlace.target && enlace.target !== "_self") || enlace.hasAttribute("download")) return;
      const url = new URL(enlace.href);
      if (url.origin !== window.location.origin) return;

      if (url.pathname === window.location.pathname) {
        // Enlace a la página en la que ya se está (el logo en el inicio, p. ej.):
        // subir suave en vez de saltar.
        if (url.hash || url.search !== window.location.search) return;
        e.preventDefault();
        if (lenisRef.current) lenisRef.current.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: reducir.matches ? "auto" : "smooth" });
        return;
      }

      porHistorial.current = false;
      // Que la inercia de Lenis no siga empujando hacia la posición anterior.
      lenisRef.current?.reset();
      if (!document.startViewTransition || reducir.matches) return;

      e.preventDefault();
      transicionar(enlace, url.pathname + url.search + url.hash);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, lenisRef]);

  return null;
}
