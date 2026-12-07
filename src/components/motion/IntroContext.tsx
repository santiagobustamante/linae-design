/**
 * Estado de la intro (loader, trazo del logo y titulares).
 *
 * Se decide con un script en <head> que corre ANTES del primer pintado, así el
 * loader tapa la página desde el primer frame. Decidirlo en un effect mostraba
 * la página un instante, le ponía el loader encima y el titular se animaba
 * escondido detrás. Guía:
 * node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md
 *
 * Atributos que deja en <html>:
 * - `data-js`: hay JavaScript, ScrollReveal puede ocultar desde el primer
 *   pintado. Si React no llega a hidratar, se quita a los 6 s y todo se ve.
 * - `data-intro`: primera visita de la sesión sin reduced-motion. Se quita a
 *   los 3,5 s, con la secuencia ya terminada.
 */
declare global {
  interface Window {
    __linaeListo?: boolean;
    __linaeIntro?: boolean;
  }
}

export const SCRIPT_INTRO = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{if(!sessionStorage.getItem("linae:intro-shown")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("linae:intro-shown","1");d.setAttribute("data-intro","");window.__linaeIntro=true;setTimeout(function(){window.__linaeIntro=false;d.removeAttribute("data-intro")},3500)}}catch(e){}setTimeout(function(){if(!window.__linaeListo)d.removeAttribute("data-js")},6000)})()`;
