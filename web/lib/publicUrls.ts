import { rewriteLoopbackPublicUrl } from "@/lib/rewriteLoopbackPublicUrl";

function envApi() {
  return process.env.NEXT_PUBLIC_JC_API_URL || "http://127.0.0.1:3040";
}
function envPortal() {
  return process.env.NEXT_PUBLIC_JC_PORTAL_URL || "http://127.0.0.1:3020";
}
function envAdmin() {
  return process.env.NEXT_PUBLIC_JC_ADMIN_URL || "http://127.0.0.1:3010";
}

/** Host de la página (LAN): navegador o vacío en SSR sin request. */
function pageHostForPublicUrls(): string | null {
  if (typeof window === "undefined") return null;
  const h = window.location.hostname.trim().toLowerCase();
  if (!h || h === "localhost" || h === "127.0.0.1") return null;
  return h;
}

function withLoopbackRewrite(base: string): string {
  const host = pageHostForPublicUrls();
  if (!host) return base;
  return rewriteLoopbackPublicUrl(base, host);
}

/** Base de la API demo (puerto 3040). En el navegador, si entras por IP de la LAN, apunta a esa IP. */
export function jcApiUrl(): string {
  return withLoopbackRewrite(envApi());
}

export function jcPortalUrl(): string {
  return withLoopbackRewrite(envPortal());
}

export function jcAdminUrl(): string {
  return withLoopbackRewrite(envAdmin());
}
