/** Reemplaza localhost / 127.0.0.1 por el host desde el que se abrió el sitio (misma máquina en LAN). */
export function rewriteLoopbackPublicUrl(baseUrl: string, pageHost: string): string {
  const h = pageHost.trim().toLowerCase();
  if (!h || h === "localhost" || h === "127.0.0.1") return baseUrl;
  try {
    const u = new URL(baseUrl);
    if (u.hostname !== "127.0.0.1" && u.hostname !== "localhost") return baseUrl;
    u.hostname = h;
    return u.toString();
  } catch {
    return baseUrl;
  }
}
