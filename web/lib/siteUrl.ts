/** URL pública del sitio (sin barra final). Usada en sitemap, OG y JSON-LD. */
export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000").replace(/\/$/, "");
}
