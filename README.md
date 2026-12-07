# Linae Design — portafolio web

Sitio del portafolio de Yuliana Salazar, diseñadora industrial en Bogotá. En producción: https://linae-design.vercel.app

Hecho con Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19, TypeScript, Tailwind CSS v4, GSAP con ScrollTrigger y Lenis. Las transiciones entre páginas usan View Transitions y respetan "reducir movimiento".

## Cómo correrlo

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # build de producción
npm run start    # sirve el build
```

## Dónde se edita el contenido

- `src/content/site.ts`: textos del sitio y datos de contacto. El botón "Escríbeme" y el número del pie abren WhatsApp con `WHATSAPP_URL`, que sale del teléfono de este archivo.
- `src/content/proyectos.ts`: las fichas de los cinco proyectos (portada, galería, proceso, resultados).
- `public/assets/`: logo, isotipo e imágenes de los proyectos.

Al cambiar la portada de un proyecto hay que actualizar sus `medidasPortada` (y `posicionPortada` o `proporcionHero` si hace falta): el héroe usa la proporción exacta del archivo para que la tarjeta vuele hasta él sin saltos.

## Estructura

- `src/app/`: rutas (inicio, `proyectos/[slug]`, `sobre-mi`, `contacto`, `style-guide` interna sin indexar), `sitemap.ts`, `robots.ts` e imagen Open Graph.
- `src/components/ui/`: encabezado, pie, botones, tarjetas de proyecto.
- `src/components/motion/`: cortina de página, vuelo de la portada, pista de proceso fija, slider antes/después, revelados.
- `src/fonts/`: Sully Jonquières y Plantin MT Pro, cargadas en local.

## Despliegue

El sitio vive en Vercel, en el proyecto `linae-design`. Con el repositorio conectado, cada push a `main` publica en producción y las demás ramas generan una vista previa.

`NEXT_PUBLIC_SITE_URL` (URL pública del sitio, usada en metadatos, sitemap y robots) se define en las variables de entorno de Vercel. Sin ella el sitio usa un valor de relleno. No se suben archivos `.env*`.

## Notas

- `CONTENIDO_FASE1.md` a `CONTENIDO_FASE5.md` son la bitácora de decisiones y pendientes de cada fase.
- Las fuentes y las imágenes son material licenciado o del cliente: mantener este repositorio privado.
