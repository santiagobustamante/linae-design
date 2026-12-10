import { Libre_Franklin } from "next/font/google";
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

// Subtítulo (Heavy, 800) y texto (Book, 400): el Brand Book pide Franklin
// Gothic, pero no hay archivos con licencia web. Libre Franklin es una versión
// libre (OFL) del mismo diseño; Next la descarga al compilar y la sirve desde
// el propio sitio. Si Yuliana consigue la original, se cambia aquí por
// localFont() y nada más.
export const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-franklin",
  display: "swap",
});
