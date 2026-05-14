import { heroImages } from "@/lib/data";

export type SiteContent = {
  heroImages: string[];
  nosotrosCover: string;
};

const defaultNosotrosCover =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80";

export const defaultSiteContent: SiteContent = {
  heroImages: [...heroImages],
  nosotrosCover: defaultNosotrosCover,
};

function normalizeSite(raw: unknown): SiteContent {
  const o = raw as { heroImages?: unknown; nosotrosCover?: unknown };
  const urls = Array.isArray(o.heroImages)
    ? o.heroImages.map((x) => String(x || "").trim()).filter((u) => /^https?:\/\//i.test(u))
    : [];
  const cover =
    typeof o.nosotrosCover === "string" && /^https?:\/\//i.test(o.nosotrosCover.trim())
      ? o.nosotrosCover.trim()
      : defaultSiteContent.nosotrosCover;
  return {
    heroImages: urls.length ? urls : defaultSiteContent.heroImages,
    nosotrosCover: cover,
  };
}

/**
 * URL de la API para peticiones hechas **desde el servidor** (RSC).
 * No usar `headers()` aquí: en algunos contextos (Suspense, reanudación async) Next puede fallar con 500.
 * En la misma máquina `127.0.0.1:3040` es correcto; en el navegador (otra PC en LAN) `publicUrls` reescribe el host.
 */
function apiBaseForServerFetch(): string {
  return process.env.NEXT_PUBLIC_JC_API_URL || "http://127.0.0.1:3040";
}

export async function fetchSiteContent(): Promise<SiteContent> {
  try {
    const controller = new AbortController();
    const kill = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${apiBaseForServerFetch()}/api/site`, {
      next: { revalidate: 8 },
      signal: controller.signal,
    });
    clearTimeout(kill);
    if (!res.ok) return defaultSiteContent;
    const j = (await res.json()) as unknown;
    try {
      return normalizeSite(j);
    } catch {
      return defaultSiteContent;
    }
  } catch {
    return defaultSiteContent;
  }
}
