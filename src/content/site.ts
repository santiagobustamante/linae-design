// Contenido de texto del sitio — Fase 1.
// Fuente: Linae/LINAE (Brand Book, The Brand Flower, POrt.pdf).
// Editar aquí no requiere tocar componentes.

// Placeholder hasta que el sitio tenga dominio definitivo — se puede
// sobreescribir sin tocar código seteando NEXT_PUBLIC_SITE_URL en el entorno
// de despliegue. Usado por metadata (Open Graph/canonical), robots.ts y
// sitemap.ts.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://linae-design.example.com";

export const marca = {
  nombre: "Linae Design",
  tagline: "Diseñar comienza por escuchar",
  claim: "El diseño es un acto de empatía.",
  lema: "Diseño que no se detiene",
};

export const hero = {
  titulo: "Diseñar desde la escucha\npara dar forma a lo que perdura.",
  intro:
    "Soy Yuliana Salazar, diseñadora industrial de la Universidad Nacional de Colombia. Desde Bogotá investigo, prototipo y materializo objetos, servicios e identidades que nacen de comprender a quien los habita.",
  cta: "Sobre mí",
};

// Los títulos de capítulo salen del índice de POrt.pdf (p. 2).
export const sobreMi = {
  titulo: "La mirada y el origen",
  nombre: "Yuliana Salazar",
  rol: "Diseñadora Industrial",
  universidad: "Universidad Nacional de Colombia",
  // Frase de transición elegida por Yuliana (de ella a Linae): va tal cual.
  presentacion:
    "Soy Yuliana Salazar, diseñadora industrial en Bogotá, y Linae es el espacio desde donde escucho, investigo y doy forma a objetos, espacios, sistemas e identidades que perduran.",
  // Recorte 3:4 sin las personas que pasaban al fondo y sin metadatos.
  retrato: {
    src: "/assets/perfil/yuliana-salazar.jpg",
    alt: "Yuliana Salazar, diseñadora industrial en Bogotá",
    ancho: 960,
    alto: 1280,
  },
  bio: [
    "Entiendo el diseño industrial como el equilibrio entre la precisión técnica y la experiencia humana. Observo lo cotidiano con calma para crear productos que respondan a necesidades reales, pero también sistemas capaces de comunicar una identidad.",
    "Disfruto explorar el diseño desde distintas escalas: investigar, prototipar y desarrollar proyectos, así como construir el lenguaje visual y fotográfico que los acompaña. Para mí, cada proyecto es el resultado de escuchar con rigor para transformar una idea en materia con sentido.",
  ],
  proceso: "Investigar · Prototipar · Materializar",
  habilidades: [
    { sigla: "Rh", nombre: "Rhino", area: "Modelado 3D", uso: "Modelado de superficies", color: "bg-burgundy text-cream" },
    { sigla: "Fu", nombre: "Fusion", area: "Modelado 3D", uso: "Modelado paramétrico y planos", color: "bg-sage text-ink" },
    { sigla: "Ai", nombre: "Adobe Illustrator", area: "Diseño gráfico", uso: "Identidad y piezas gráficas", color: "bg-dustyrose text-ink" },
    { sigla: "Id", nombre: "Adobe InDesign", area: "Diseño editorial", uso: "Manuales y publicaciones", color: "bg-ink text-cream" },
  ],
  educacion: [
    {
      titulo: "Diseño Industrial",
      institucion: "Universidad Nacional de Colombia",
    },
    {
      titulo: "Intercambio académico",
      institucion: "Universidad de Sevilla",
    },
    {
      titulo: "Diseño UI/UX",
      institucion: "California Institute of the Arts (Coursera)",
    },
    {
      titulo: "Marketing Digital para E-commerce",
      institucion: "Universidad de Palermo (Coursera)",
    },
  ],
};

export const metodo = {
  titulo: "El método y la escucha",
  subtitulo: "Filosofía, rigor técnico y proceso de co-creación",
  proposito: {
    frase: "El diseño es un acto de empatía.",
    texto:
      "Responder a las personas y evolucionar junto a sus contextos, uniendo la sensibilidad artesanal con el rigor técnico del diseño para crear productos y servicios que acompañen.",
  },
  mision: {
    frase: "Diseñar comienza por escuchar",
    texto:
      "Diseñadora industrial en Bogotá con proyección global. Diseño productos, servicios e identidades desde la escucha y el detalle, integrando investigación cualitativa y prototipado colaborativo para transformar necesidades complejas en soluciones honestas que dignifiquen la vida cotidiana.",
  },
  filosofia:
    "El diseño es un acto de empatía porque ningún objeto o sistema tiene sentido si no nace de comprender a quien lo habita.",
};

type Pieza = {
  src: string;
  alt: string;
  pie: string;
  /** Imagen fija del video; sin ella la pieza es una foto. */
  portada?: string;
  /** Ficha del proyecto al que pertenece, si la hay. */
  proyecto?: { slug: string; nombre: string };
};

// Registro del proceso, junto a "El método y la escucha". Fotos en 3:4 y videos
// en 9:16, recortados, sin audio ni metadatos.
export const practica: { titulo: string; piezas: Pieza[] } = {
  titulo: "En la práctica",
  piezas: [
    {
      src: "/assets/practica/taller-tornillo-banco.jpg",
      alt: "Yuliana Salazar lima una pieza sujeta en el tornillo de banco del taller",
      pie: "Limado de una pieza en el tornillo de banco",
    },
    {
      src: "/assets/practica/mesa-estructura.mp4",
      portada: "/assets/practica/mesa-estructura.jpg",
      alt: "Video sin sonido: Yuliana trabaja en el piso sobre la estructura tubular de la mesa Luxa",
      pie: "Ensamblaje de la mesa",
      proyecto: { slug: "luxa", nombre: "Luxa" },
    },
    {
      src: "/assets/practica/analisis-morfologico.jpg",
      alt: "Yuliana Salazar junto a las láminas de análisis morfológico del sacapuntas Kastor",
      pie: "Análisis morfológico del sacapuntas Kastor (Alessi)",
    },
    {
      src: "/assets/practica/bogotana-vinilo.mp4",
      portada: "/assets/practica/bogotana-vinilo.jpg",
      alt: "Video sin sonido: firma con marcador plateado sobre un vinilo de Bogotana Records",
      pie: "Firma sobre el vinilo de",
      proyecto: { slug: "bogotana-records", nombre: "Bogotana Records" },
    },
  ],
};

export const contacto = {
  titulo: "El diálogo abierto",
  subtitulo: "Mesas de trabajo y colaboración",
  ciudad: "Bogotá, Colombia",
  telefono: "+57 310 398 0317",
  email: "yusalazarr@unal.edu.co",
  instagram: "@linae.design",
  cta: "Escríbeme",
};

/** Chat de WhatsApp con el teléfono de contacto. wa.me solo acepta dígitos, con
 * el indicativo del país. */
export const WHATSAPP_URL = `https://wa.me/${contacto.telefono.replace(/\D/g, "")}`;

// El teléfono es el indicado en diciembre de 2026. PENDIENTE (ver
// PROMPT_MAESTRO_LINAE.md): confirmar si el correo, tomado de POrt.pdf, es el
// definitivo o si prefiere uno profesional separado del personal.
