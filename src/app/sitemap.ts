import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { proyectos } from "@/content/proyectos";

// Sin `lastModified` a propósito: con `cacheComponents` activo, usar
// `new Date()` aquí vuelve este archivo dinámico (se recalcula en cada
// request) en vez de quedar prerenderizado como estático.
export default function sitemap(): MetadataRoute.Sitemap {
  const paginasFijas: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/proyectos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/sobre-mi`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/contacto`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const paginasProyectos: MetadataRoute.Sitemap = proyectos.map((p) => ({
    url: `${SITE_URL}/proyectos/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...paginasFijas, ...paginasProyectos];
}
