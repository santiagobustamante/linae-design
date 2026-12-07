# Fase 1 — Arquitectura de contenido (resultado)

## Sitemap final

- `/` — Home: hero de marca + intro + teaser de proyectos + teaser de contacto.
- `/sobre-mi` (o sección en home) — bio, formación, método/filosofía.
- `/proyectos` — grid de los 5 proyectos.
- `/proyectos/[slug]` — plantilla de caso de estudio: `el-cometa`, `bogotana-records`, `luxa`, `lumina`, `oasis`.
- `/contacto` — datos de contacto + redes.

Contenido de texto en [`src/content/site.ts`](src/content/site.ts), fichas de proyecto en [`src/content/proyectos.ts`](src/content/proyectos.ts). Cero texto placeholder: todo viene de los PDF fuente en `Recursos/`.

## Selección final de proyectos (5, no 7)

Revisé los ~2000 páginas combinadas de los PDF de proyecto (extracción + renderizado de páginas con PyMuPDF) para separar **diseño propio del equipo** de **referentes/moodboard de terceros** — esto importa porque varias cartillas (sobre todo Bogotana) mezclan ambos, y publicar un referente como si fuera trabajo propio sería un problema de atribución.

Quedaron dentro, con imágenes ya verificadas y copiadas a `public/assets/proyectos/`:

1. **El Cometa** — rebranding real de una panadería bogotana (1948). Logo, isotipo (el cometa), paleta y diagrama DEM son autoría del equipo.
2. **Bogotana Records** — identidad para sello discográfico. Logo, diagrama DEM, paleta, tipografía y un mockup de vinilo son autoría del equipo; descarté el moodboard de referentes (fotos de empaques/portadas de otros sellos tomadas de internet).
3. **Luxa** — mesa auxiliar para laptop, proyecto individual de Yuliana. Las 3 imágenes son material de entrega propio.
4. **Lumina / Spectro** — luminaria de escritorio conceptual. Usé específicamente los bocetos marcados en la bitácora como "Propuestas elaboradas por: Yuliana Salazar", no los de sus compañeras.
5. **Oasis** — objeto inspirado en Caño Cristales. Usé el tablero de ideación real del equipo; descarté las fotos de Caño Cristales que el PDF mismo cita como tomadas de un sitio de ecoturismo externo.

**Quedaron fuera** del grid principal (no por falta de mérito, sino de material visual propio): Avanti, Sabaneando y SynttCBE son solo documentos de texto académico sin fotos/renders/mockups propios en `Recursos/`. Quedan anotados en `proyectos.ts` por si Yuliana quiere sumarlos más adelante con material nuevo.

## Pendientes reales para Yuliana

1. **Confirmar los datos de contacto** de `POrt.pdf` (teléfono/correo) como los definitivos a publicar, o dar otros de uso profesional.
2. **Logo vectorial de Linae** — sigue sin existir fuera de los PDF/mockups rasterizados; se necesita para el favicon y el header final (Fase 2-3).
3. Si quiere, fotos/renders nuevos de Avanti, Sabaneando o SynttCBE para sumarlos al portafolio.

## Nota técnica

Los PDF de Bogotana y El Cometa pesan decenas/cientos de MB porque incluyen moodboards fotográficos completos — por eso extraje y rendericé páginas puntuales (con PyMuPDF) en vez de copiar los PDF enteros al proyecto.
