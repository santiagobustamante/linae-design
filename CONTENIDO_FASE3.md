# Fase 3 — Construcción estructural (resultado)

Sitio completo navegable, responsive, **sin animación de scroll/motion todavía** (eso es Fase 4) — solo transiciones CSS básicas de hover ya construidas en Fase 2.

## Páginas reales construidas

- **`/`** — Home: hero (`hero.titulo`/`hero.intro` real), cita de la filosofía de marca, teaser de 3 proyectos destacados, teaser de contacto.
- **`/proyectos`** — grid completo de los 5 proyectos con filtro por categoría (Todos/Branding/Producto/Investigación), funcional (probado en navegador).
- **`/proyectos/[slug]`** — plantilla de caso de estudio real, poblada con los 5 proyectos: contexto, proceso (hitos), resultado, rol de Yuliana, equipo, imagen hero + galería del resto de imágenes. Generada estáticamente (`generateStaticParams`), con `generateMetadata` por proyecto.
- **`/sobre-mi`** — bio completa, formación, método/filosofía (contenido real de `content/site.ts`).
- **`/contacto`** — datos reales (ciudad, correo con `mailto:`, teléfono con `tel:`, Instagram), botón de contacto.

## Navegación y accesibilidad

- `Navbar` ahora es responsive de verdad: menú hamburguesa en mobile (botón con `aria-expanded`/`aria-controls`/`aria-label`, operable por teclado al ser un `<button>` nativo), nav horizontal en desktop.
- `Navbar`, `Footer` y `CustomCursor` quedaron cableados una sola vez en `layout.tsx` (antes estaban duplicados manualmente en `/style-guide`).
- Todas las imágenes usan `next/image` con `sizes` correcto; todos los `alt` vienen de los datos ya verificados en Fase 1.
- Metadatos por página (`title`/`description`) en cada ruta, con `title` templado desde el layout (`%s — Linae`).

## Bug real encontrado y corregido

Al cablear `Navbar`/`Footer` como hijos directos de un `<body>` en `flex flex-col`, el contenedor estándar `.container-brand` (que usa `margin-inline: auto` para centrarse) **colapsaba a su ancho de contenido** en vez de ocupar todo el ancho disponible — un comportamiento real de Flexbox: un margen automático en el eje cruzado desactiva el `stretch` por defecto. Esto rompía el header/footer en mobile (menú desplegable angosto y mal posicionado) y en desktop. Lo arreglé en la fuente (`.container-brand` en `globals.css`, agregando `width: 100%`) en vez de parchar cada componente, para que no vuelva a pasar si se reutiliza el contenedor en otro lugar.

Verificado en navegador: desktop y mobile (375px), menú mobile abre/cierra correctamente, filtro de proyectos funciona, todas las rutas cargan sin errores de consola reales.

## Decisión tomada (pendiente #5 del contexto)

**Contacto sin backend propio**: por ahora `/contacto` usa `mailto:`/`tel:` directos, sin formulario con backend. Evita inventar infraestructura (Resend/Formspree) que Yuliana no pidió. Si ella quiere un formulario funcional más adelante, es un cambio acotado a esa página — avisar antes de implementarlo porque sí implica elegir y conectar un servicio de envío de correo.

## Pendientes que siguen abiertos

1. Vector original del logo (solo impresión/gran formato — para web ya está resuelto desde Fase 2).
2. Franklin Gothic con licencia web.
3. Confirmar datos de contacto definitivos con Yuliana.
4. Compresión/optimización final de imágenes pesadas (AVIF/WebP) — queda para Fase 5 junto con el resto de performance.
