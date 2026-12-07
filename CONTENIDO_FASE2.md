# Fase 2 — Sistema de diseño (resultado)

Ver en vivo: `npm run dev` → [`/style-guide`](src/app/style-guide/page.tsx) (página interna, `robots: noindex`, no enlazada desde la navegación pública).

## Qué se construyó

1. **Escala tipográfica responsive** (`clamp()`), en [`globals.css`](src/app/globals.css): `--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-subtitle`, `--fs-body`, `--fs-aux`, para los 4 niveles de jerarquía de marca (Título/Subtítulo/Texto/Auxiliar) más dos tamaños de encabezado de sección.
2. **Contenedor y retícula**: `--container-max` (1440px) + `--gutter` (clamp) vía la clase `.container-brand`; retícula de 12 columnas en desktop / 4 en mobile con utilidades nativas de Tailwind (`grid-cols-4 md:grid-cols-12`).
3. **Componentes base** (sin animación de scroll todavía, solo transiciones CSS de hover), en `src/components/ui/`:
   - `Button` (primario/secundario)
   - `UnderlineLink` (subrayado animado en hover)
   - `Pill` (categoría: Branding/Producto/Investigación, coloreada por tipo)
   - `ProjectCard` (reutilizable, ya conectada a `content/proyectos.ts`)
   - `Navbar` y `Footer`
   - `CustomCursor` — placeholder estático: punto borgoña que sigue el mouse 1:1, sin inercia ni magnetismo (eso es Fase 4); se desactiva solo en dispositivos táctiles
   - `BrandTexture` — aplica las texturas de marca como fondo de sección a baja opacidad
4. **Patrón/textura de marca**: extraje del propio Brand Book (cap. 2, "Textura") las dos tramas oficiales (verde salvia y borgoña) y las dejé como asset reutilizable en `public/assets/brand/textura-*.jpg`, usadas solo como fondo full-bleed de baja frecuencia visual — tal como el Brand Book exige explícitamente ("no alterar la proporción de los módulos", "no usar colores fuera de la paleta").
5. **Modo oscuro**: no implementado, según el brief — el crema sigue siendo la base, negro/borgoña solo como contraste puntual.

## Logotipo e isotipo (pendiente #2 del contexto, parcialmente resuelto)

El Brand Book (`Recursos/LINAE/Brand Book_ Linae.pdf`) sí incluye el wordmark "Linæ Design" y el isotipo (el monograma "æ" con el punto) en alta calidad dentro del PDF. Recorté y limpié ambos en alta resolución:

- `public/assets/brand/linae-logotype.png` — wordmark completo, usado en el header/footer del style guide.
- `public/assets/brand/linae-isotipo-badge.png` — el isotipo en formato badge (fondo borgoña), usado como `src/app/icon.png` (favicon/ícono de pestaña).

**Esto no reemplaza el pendiente real**: siguen siendo recortes rasterizados de un PDF, no un archivo vectorial (SVG/AI). Sirven perfectamente para web (header, favicon, redes), pero si Yuliana necesita el logo en impresión, señalética o gran formato, se sigue necesitando el vector original. Lo marco así explícitamente en el propio `/style-guide`.

## Pendientes que siguen abiertos

1. Vector original (SVG/AI) del logo — solo para usos de impresión/gran formato; para web ya está resuelto.
2. Franklin Gothic con licencia web (igual que en Fase 0/1) — sigue en fallback de sistema.
3. Confirmar datos de contacto definitivos (heredado de Fase 1).
