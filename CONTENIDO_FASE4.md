# Fase 4 — Capa de interacción y motion (resultado)

Los 11 efectos pedidos están implementados y verificados en navegador (desktop, mobile 375px y `prefers-reduced-motion: reduce` forzado), todos con fallback accesible real, no solo "apagar la animación".

## Infraestructura

- **`usePrefersReducedMotion`** (`src/hooks/usePrefersReducedMotion.ts`): hook único que lee `(prefers-reduced-motion: reduce)` vía `matchMedia`, con listener a cambios en vivo. Todo componente de motion lo consulta y, si es `true`, renderiza una versión estática equivalente (nunca solo "sin animar un elemento que igual queda oculto").
- **`SmoothScrollProvider`**: Lenis sincronizado con el ticker de GSAP (`ScrollTrigger.update` en cada scroll), expuesto por contexto (`useLenis`). Si `prefers-reduced-motion` está activo, Lenis **ni se instancia** — scroll nativo del navegador, sin smoothing.
- **`IntroContext`** (`useIsFirstLoad`): una sola fuente de verdad sobre si es la primera carga de la sesión (`sessionStorage`), para que `IntroLoader` y el logo del `Navbar` no compitan leyendo/escribiendo el mismo flag por su cuenta.

## Los 11 efectos

1. **Smooth scroll** — Lenis + GSAP ticker (arriba).
2. **Loader inicial** (`IntroLoader`) — isotipo a pantalla completa, 1.1s + fade, solo en la primera carga de la sesión y solo sin reduced-motion.
3. **Hero split-text + logo que se construye** — `RevealText` anima el titular del home palabra por palabra; el logo del `Navbar` hace un wipe `clip-path` izquierda→derecha sincronizado con el loader. No hay un logo vectorial aún (sigue pendiente, ver abajo), así que la "construcción" es un reveal del wordmark rasterizado, no un dibujo de trazos.
4. **Scroll-reveals** (`ScrollReveal`) — fade+translate con GSAP ScrollTrigger, aplicado en **todas** las páginas (home, listado de proyectos, detalle de cada proyecto, sobre-mí, contacto), con `variant="text"` (rápido, 22px) y `variant="image"` (más lento, 48px) para que no se sienta repetitivo.
5. **Before/after slider** (`BeforeAfterSlider`) — comparación boceto/resultado en el caso Luxa (único proyecto con boceto propio disponible); arrastre por puntero y flechas de teclado, `role="slider"` con atributos ARIA.
6. **Grid de proyectos interactivo + preview en hover** — en vez de una imagen flotante que sigue el cursor (poco útil cuando la grilla ya muestra miniaturas), el hover del cursor personalizado crece y muestra la etiqueta "Ver proyecto" sobre la tarjeta.
7. **Transición de imagen compartida** (`SharedImageTransition`) — al hacer clic en una tarjeta de proyecto, la imagen "vuela" desde su posición en la grilla hasta el hero de la página del caso de estudio (medición de `rect` + `sessionStorage`, ya que Next App Router no tiene shared-element transitions nativas entre rutas completas).
8. **Cursor personalizado** (`CustomCursor`) — punto que sigue el mouse, crece sobre links y tarjetas de proyecto (con etiqueta), y se desactiva automáticamente en dispositivos táctiles (`(hover: hover) and (pointer: fine)`).
9. **Sección pineada con scroll horizontal** (`ProcesoPinned`) — el timeline de "Proceso" de cada proyecto se vuelve una franja horizontal que se pinea y avanza con el scroll vertical. Ver bug real abajo.
10. **Loader + wipe de página** (`PageCurtain`) — cortina burgundy que cubre/revela en cada cambio de ruta, sincronizada en duración con la transición de imagen compartida para que ambas resuelvan casi al mismo tiempo.
11. **Botones magnéticos** (`useMagnetic`) — los `Button` (CTAs) se desplazan hacia el cursor al pasar cerca (`translate` proporcional a la distancia al centro); los `UnderlineLink` no, por diseño (el prompt lo pide solo para botones).

## Bugs reales encontrados y corregidos

**Cursor descentrado (arrastraba desde Fase 2).** El punto del cursor tenía las clases de Tailwind `-translate-x-1/2 -translate-y-1/2` para centrarse, pero el `mousemove` hacía `style.transform = translate(x,y)` directo — un `style.transform` inline reemplaza por completo el transform calculado, así que el centrado se perdía en cada movimiento (el punto seguía con la esquina, no el centro). Pasaba desapercibido en Fase 2 porque el punto era pequeño; se hizo evidente ahora al agrandarlo en hover. Corregido uniendo ambos transforms en una sola cadena JS: `translate(Xpx, Ypx) translate(-50%, -50%)`.

**Scroll horizontal pineado casi no se movía.** `ProcesoPinned` calculaba bien la distancia de scroll necesaria (`track.scrollWidth - section.offsetWidth`), pero el *pin-spacer* que GSAP inserta para reservar ese espacio se quedaba con la altura natural de la sección, sin sumar nada — la sección quedaba pineada pero el contenido siguiente ya estaba avanzando debajo casi de inmediato. Después de instrumentar el propio `ScrollTrigger` en vivo (loggeando sus `start`/`end` reales) se confirmó que el rango de scroll se calculaba bien, pero `pinSpacing` no lo aplicaba al spacer con el `pinType` que esta versión de GSAP (3.15.1, más nueva que cualquiera documentada en mi entrenamiento) elige por defecto. Forzar `pinType: "fixed"` junto con `pinSpacing: true` explícitos corrige la reserva de espacio; de paso se reescribió el `useEffect` para destruir y recrear el trigger con la distancia medida en cada resize, en vez de depender de que `ScrollTrigger.refresh()` recalculara un `end` basado en función (no lo hacía de forma fiable). Verificado scrolleando a posiciones exactas: los 4 pasos de Luxa aparecen en orden y el pin suelta limpiamente después.

## Decisión tomada

**Cortina de página + imagen compartida corren en simultáneo, sin coordinarse.** La primera versión de `PageCurtain` tenía lógica para que un clic en una tarjeta de proyecto "saltara" la cortina y dejara ver solo la imagen volando. Al trazar el timing de render/efectos de React se identificó una condición de carrera real: `AnimatePresence` podía arrancar una animación basada en un flag de `sessionStorage` leído de forma obsoleta y quedar desmontado a mitad de camino, dejando la cortina burgundy **trabada en pantalla**. Se descartó esa ruta por frágil; ambas animaciones corren siempre juntas, con duraciones afinadas (0.4s la cortina, 0.55s el vuelo) para que resuelvan casi al mismo tiempo sin necesitar coordinación explícita.

## Pendientes que siguen abiertos

1. Vector original del logo (para la "construcción" literal por trazos; la versión actual con `clip-path` ya cumple el efecto para web).
2. Franklin Gothic con licencia web — confirmado que se puede usar de pago, solo falta el archivo de la fuente.
3. Confirmar datos de contacto definitivos con Yuliana.
4. Compresión/optimización final de imágenes (AVIF/WebP) y la advertencia de Next sobre LCP en la imagen de boceto de Luxa (sugiere `priority`/`loading="eager"`) — todo esto es Fase 5 (performance).
5. Revisar si el mismo ajuste de `pinType`/`pinSpacing` de GSAP hace falta en algún otro pin que se agregue más adelante (por ahora `ProcesoPinned` es el único `pin: true` del sitio; `ScrollReveal` no pinea, así que no le aplica).
