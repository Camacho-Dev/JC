import type { ProjectCategory, ProjectStatus } from "@/lib/data";

export type ProjectCard = {
  slug: string;
  name: string;
  location: string;
  client: string;
  duration: string;
  services: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  excerpt: string;
  description: string;
  gallery: string[];
  videoDrone?: string;
  before?: string;
  after?: string;
};

export function mergeProjectClients<T extends { slug: string; client: string }>(
  list: T[],
  rows: { slug: string; client: string }[]
): T[] {
  const map = new Map(rows.map((r) => [r.slug, r.client.trim()]));
  return list.map((p) => {
    const c = map.get(p.slug);
    return c ? { ...p, client: c } : p;
  });
}
