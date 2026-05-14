import { jcApiUrl } from "@/lib/publicUrls";

export type ProjectClientRow = { slug: string; client: string };

export async function fetchProjectClientRows(): Promise<ProjectClientRow[]> {
  try {
    const res = await fetch(`${jcApiUrl()}/api/project-clients`, { cache: "no-store" });
    if (!res.ok) return [];
    return (await res.json()) as ProjectClientRow[];
  } catch {
    return [];
  }
}
