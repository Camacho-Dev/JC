import type { MetadataRoute } from "next";
import { blogPosts, projects, services } from "@/lib/data";
import { getSiteUrl } from "@/lib/siteUrl";

const STATIC = [
  "",
  "/nosotros",
  "/servicios",
  "/proyectos",
  "/blog",
  "/faq",
  "/atencion",
  "/testimonios",
  "/aliados",
  "/contacto",
  "/cotizar",
  "/ingreso",
  "/registro",
  "/inicio",
  "/privacidad",
  "/cookies",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = STATIC.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/cotizar" || path === "/contacto" ? 0.9 : 0.75,
  }));

  for (const s of services) {
    entries.push({
      url: `${base}/servicios/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const p of projects) {
    entries.push({
      url: `${base}/proyecto/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.72,
    });
  }
  for (const b of blogPosts) {
    entries.push({
      url: `${base}/blog/${b.slug}`,
      lastModified: new Date(b.date),
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  return entries;
}
