"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { patchUserSeen } from "@/lib/api";
import { adminSiteUrl, publicSiteUrl } from "@/lib/urls";

export function PortalChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/ingreso" || pathname === "/registro";

  useEffect(() => {
    if (isAuthPage) return;
    const id = sessionStorage.getItem("jc_portal_session");
    if (!id) {
      window.location.href = publicSiteUrl();
      return;
    }
    const sessionId = id;
    let cancelled = false;
    async function ping() {
      try {
        await patchUserSeen(sessionId);
      } catch {
        /* */
      }
    }
    ping();
    const t = setInterval(() => {
      if (!cancelled) void ping();
    }, 25000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, [isAuthPage]);

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-brand/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="font-display text-xl text-brand-dark">
            Portal <span className="text-brand">JC</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm font-medium">
            <a href={publicSiteUrl()} className="text-ink/70 hover:text-brand">
              Sitio público
            </a>
            <a href={`${adminSiteUrl()}/login`} className="text-ink/60 hover:text-brand">
              Panel equipo
            </a>
            {!isAuthPage && (
              <button
                type="button"
                className="text-rose-600 hover:underline"
                onClick={() => {
                  sessionStorage.removeItem("jc_portal_session");
                  window.location.href = publicSiteUrl();
                }}
              >
                Salir
              </button>
            )}
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
