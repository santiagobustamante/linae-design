import type { Metadata } from "next";
import { sullyJonquieres, plantinMTPro, libreFranklin } from "@/fonts";
import { SITE_URL } from "@/content/site";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { SCRIPT_INTRO } from "@/components/motion/IntroContext";
import IntroLoader from "@/components/motion/IntroLoader";
import PageCurtain from "@/components/motion/PageCurtain";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import "./globals.css";

const TITULO_DEFAULT = "Linae — Yuliana Salazar, Diseñadora Industrial";
const DESCRIPCION =
  "Portafolio de Linae Design: objetos, sistemas e identidades nacidos de la escucha.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITULO_DEFAULT,
    template: "%s — Linae",
  },
  description: DESCRIPCION,
  // iOS convierte en enlace subrayado lo que parezca dirección, correo o teléfono
  // ("Colombia" quedaba subrayado en el pie). Los contactos reales ya son enlaces
  // propios, con su estilo.
  formatDetection: { telephone: false, address: false, email: false, date: false, url: false },
  openGraph: {
    title: TITULO_DEFAULT,
    description: DESCRIPCION,
    url: SITE_URL,
    siteName: "Linae Design",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO_DEFAULT,
    description: DESCRIPCION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      // Sin h-full: Lenis mide el alto de <html> para saber hasta dónde scrollear.
      className={`${sullyJonquieres.variable} ${plantinMTPro.variable} ${libreFranklin.variable} antialiased`}
      // SCRIPT_INTRO agrega atributos data-* antes de que React hidrate.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INTRO }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-cream text-ink">
        <SmoothScrollProvider>
          <IntroLoader />
          <PageCurtain />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
