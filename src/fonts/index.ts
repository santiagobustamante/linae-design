import localFont from "next/font/local";

// Título — tipografía oficial del Brand Book de Linae.
export const sullyJonquieres = localFont({
  src: "./sully-jonquieres/Sully Jonquieres MN Regular.ttf",
  variable: "--font-title",
  display: "swap",
});

// Auxiliar — tipografía oficial del Brand Book de Linae.
export const plantinMTPro = localFont({
  src: [
    { path: "./plantin-mt-pro/PlantinMTProLight.ttf", weight: "300", style: "normal" },
    { path: "./plantin-mt-pro/PlantinMTProRg.ttf", weight: "400", style: "normal" },
    { path: "./plantin-mt-pro/PlantinMTProRgIt.ttf", weight: "400", style: "italic" },
    { path: "./plantin-mt-pro/PlantinMTProBold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-aux",
  display: "swap",
});

// Subtítulo / Texto — el Brand Book pide Franklin Gothic Heavy / Book.
// PENDIENTE: no hay archivos con licencia web en Recursos/Fuentes todavía.
// Mientras llegan, usamos un fallback de sistema con proporciones similares
// (grotesca condensada/neutra) para no bloquear el desarrollo. En cuanto
// Yuliana entregue los .woff2 con licencia, reemplazar por localFont() igual
// que arriba y quitar este comentario.
export const franklinGothicFallbackVar = "--font-body";
