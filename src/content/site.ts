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
  kicker: "Portafolio — Diseñadora Industrial",
  titulo: "Diseñar desde la escucha\npara dar forma a lo que perdura.",
  intro:
    "Soy Yuliana Salazar, diseñadora industrial en Bogotá. Investigo, prototipo y materializo objetos, servicios e identidades que nacen de comprender a quien los habita.",
  cta: "Ver proyectos",
};

export const sobreMi = {
  titulo: "La mirada y el origen",
  nombre: "Yuliana Salazar",
  rol: "Diseñadora Industrial",
  bio: [
    "Entiendo el diseño industrial como el equilibrio entre la precisión técnica y la experiencia humana. Observo lo cotidiano con calma para crear productos que respondan a necesidades reales, pero también sistemas capaces de comunicar una identidad.",
    "Disfruto explorar el diseño desde distintas escalas: investigar, prototipar y desarrollar proyectos, así como construir el lenguaje visual y fotográfico que los acompaña. Para mí, cada proyecto es el resultado de escuchar con rigor para transformar una idea en materia con sentido.",
  ],
  proceso: "Investigar · Prototipar · Materializar",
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
  valores: [
    {
      titulo: "El buen diseño no se impone, dialoga",
      texto:
        "El diseño no nace de un escritorio ni de certezas individuales. Nace de la escucha activa, la lectura del contexto y el respeto por el territorio.",
    },
    {
      titulo: "Las comunidades no son beneficiarias: son coautoras",
      texto:
        "Rechazamos las posturas asistencialistas o extractivas donde el diseño llega a “resolver” desde afuera.",
    },
  ],
};

export const contacto = {
  titulo: "El diálogo abierto",
  subtitulo: "Mesas de trabajo y colaboración",
  ciudad: "Bogotá, Colombia",
  telefono: "+57 302 746 1441",
  email: "yusalazarr@unal.edu.co",
  instagram: "@Linae.design",
  cta: "Escríbeme",
};

/** Chat de WhatsApp con el teléfono de contacto. wa.me solo acepta dígitos, con
 * el indicativo del país. */
export const WHATSAPP_URL = `https://wa.me/${contacto.telefono.replace(/\D/g, "")}`;

// PENDIENTE (bloqueante, ver PROMPT_MAESTRO_LINAE.md): confirmar con Yuliana
// si el teléfono/correo de POrt.pdf son los definitivos para publicar en el
// sitio, o si prefiere otros de contacto profesional separados del personal.
