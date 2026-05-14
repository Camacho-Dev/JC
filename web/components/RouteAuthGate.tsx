"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, type ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { pathRequiresSession, sessionGateCopy } from "@/lib/authSessionRoutes";

const easeOut = [0.22, 1, 0.36, 1] as const;

function safeNext(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return "/inicio";
  return path;
}

function IconLock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" strokeLinecap="round" />
    </svg>
  );
}

function IconShield({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinejoin="round" />
    </svg>
  );
}

function IconSpark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden>
      <path d="m12 3-1.9 5.8-6.1.1 4.8 3.5-1.8 5.7 5-3.6 5 3.6-1.8-5.7 4.8-3.5-6.1-.1L12 3z" strokeLinejoin="round" />
    </svg>
  );
}

function IconRedoPage({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden>
      <path d="M3 12a9 9 0 0 1 15-6.7" strokeLinecap="round" />
      <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const trustItems = [
  { Icon: IconShield, t: "Acceso identificado", d: "Historial y trazabilidad ligados a tu cuenta." },
  { Icon: IconSpark, t: "Alta sin compromiso", d: "Registrarse no obliga a contratar obra." },
  { Icon: IconRedoPage, t: "Continuidad de ruta", d: "Al entrar, volvés exactamente a esta URL." },
] as const;

export function RouteAuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, user } = useAuth();
  const reduce = useReducedMotion();
  const gated = pathRequiresSession(pathname);
  const next = pathname ? safeNext(pathname) : "/inicio";
  const copy = pathname ? sessionGateCopy(pathname) : sessionGateCopy("/inicio");
  const eyebrow = copy.eyebrow ?? "Experiencia JC";

  const destLabel = useMemo(() => (next.length > 48 ? `${next.slice(0, 46)}…` : next), [next]);

  const goHome = useCallback(() => {
    router.push("/");
  }, [router]);

  useEffect(() => {
    if (!gated || !ready || user) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") goHome();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gated, ready, user, goHome]);

  useEffect(() => {
    if (!gated || !ready || user) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [gated, ready, user]);

  if (!gated) {
    return <>{children}</>;
  }

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <motion.div
          className="relative h-11 w-11"
          initial={reduce ? false : { opacity: 0.6 }}
          animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand/30 to-brand-dark/20 blur-md" />
          <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-brand/25 border-t-brand bg-white shadow-sm">
            <IconLock className="h-5 w-5 text-brand" />
          </div>
        </motion.div>
        <p className="text-[13px] font-medium tracking-wide text-ink/50">Verificando sesión…</p>
      </div>
    );
  }

  if (user) {
    return <>{children}</>;
  }

  const ingreso = `/ingreso?next=${encodeURIComponent(next)}`;
  const registro = `/registro?next=${encodeURIComponent(next)}`;

  const cardVariants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 380, damping: 32, mass: 0.85 },
    },
  };

  const listParent = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: reduce ? 0 : 0.12 },
    },
  };

  const listItem = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
  };

  return (
    <div className="relative">
      <div
        aria-hidden
        className={`pointer-events-none select-none transition-[filter,opacity] duration-300 ease-out motion-reduce:transition-none ${
          reduce ? "opacity-75" : "opacity-90 blur-[2px] motion-reduce:blur-none"
        }`}
      >
        {children}
      </div>

      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <div
          aria-hidden
          className={`absolute inset-0 z-0 cursor-default bg-gradient-to-b from-slate-950/40 via-slate-950/50 to-slate-950/60 backdrop-blur-3xl motion-reduce:backdrop-blur-md`}
          onClick={goHome}
        />

          {!reduce && (
            <>
              <motion.div
                className="pointer-events-none absolute left-[8%] top-[18%] z-[1] h-[min(420px,50vw)] w-[min(420px,50vw)] rounded-full bg-brand/[0.22] blur-[100px]"
                aria-hidden
                initial={false}
                animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.5, 0.35] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="pointer-events-none absolute bottom-[12%] right-[5%] z-[1] h-[min(380px,45vw)] w-[min(380px,45vw)] rounded-full bg-brand-light/[0.18] blur-[90px]"
                aria-hidden
                initial={false}
                animate={{ scale: [1, 1.05, 1], opacity: [0.28, 0.42, 0.28] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
            </>
          )}

          <div
            className="pointer-events-none absolute inset-0 z-[1] opacity-[0.35] mix-blend-overlay motion-reduce:opacity-0"
            style={{
              backgroundImage: `linear-gradient(125deg, transparent 40%, rgba(255,255,255,0.05) 50%, transparent 60%)`,
              backgroundSize: "200% 200%",
            }}
            aria-hidden
          />

          <motion.div
            className="relative z-10 w-full max-w-[28rem] sm:max-w-[32rem]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-gate-title"
            aria-describedby="auth-gate-desc"
            variants={cardVariants}
            initial="hidden"
            animate="show"
          >
            <div className="pointer-events-none absolute -inset-px rounded-[1.4rem] bg-gradient-to-b from-white/25 via-white/5 to-transparent opacity-90" aria-hidden />
            <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_32px_64px_-24px_rgba(15,23,42,0.45)]" aria-hidden />

            <div className="relative overflow-hidden rounded-[1.35rem] border border-white/20 bg-white/[0.97] shadow-[0_32px_64px_-20px_rgba(15,23,42,0.55),0_0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl">
              {!reduce && (
                <motion.div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-90"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.8, ease: "easeInOut", delay: 0.2 }}
                  aria-hidden
                />
              )}

              <div className="relative h-[3px] bg-gradient-to-r from-brand via-brand-light to-brand-dark" aria-hidden />

              <div className="relative px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-9">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200/90 pb-5">
                  <div className="flex items-baseline gap-2 font-display text-[15px] tracking-tight text-ink">
                    <span className="font-bold text-brand">JC</span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">Constructora</span>
                  </div>
                  <span className="rounded-full border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Área privada
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-brand/20 via-brand-light/10 to-transparent opacity-80 blur-md motion-reduce:opacity-0" aria-hidden />
                    <div className="relative flex h-[3.75rem] w-[3.75rem] items-center justify-center rounded-2xl bg-gradient-to-br from-white to-cream-deep/80 text-brand shadow-[0_1px_0_0_rgba(255,255,255,0.9)_inset,0_8px_24px_-8px_rgba(30,90,140,0.35)] ring-1 ring-brand/15">
                      <IconLock className="h-[1.65rem] w-[1.65rem]" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand/90">{eyebrow}</p>
                    <h2
                      id="auth-gate-title"
                      className="mt-2 text-balance font-display text-[1.65rem] leading-[1.15] tracking-tight text-ink sm:text-[1.85rem]"
                    >
                      {copy.title}
                    </h2>
                    <p id="auth-gate-desc" className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-[0.97rem]">
                      {copy.body}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Destino tras login</span>
                  <code className="max-w-full truncate rounded-lg border border-slate-200/95 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
                    {destLabel}
                  </code>
                </div>

                <motion.ul
                  className="mt-7 grid gap-2.5 sm:grid-cols-3 sm:gap-3"
                  variants={listParent}
                  initial="hidden"
                  animate="show"
                >
                  {trustItems.map((item) => (
                    <motion.li key={item.t} variants={listItem}>
                      <div className="group relative h-full overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/90 p-3.5 shadow-[0_1px_0_0_rgba(255,255,255,0.85)_inset] transition duration-300 hover:border-brand/20 hover:shadow-md">
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/25 to-transparent opacity-0 transition group-hover:opacity-100"
                          aria-hidden
                        />
                        <item.Icon className="h-5 w-5 text-brand" />
                        <p className="mt-2 text-[11px] font-bold leading-snug text-ink">{item.t}</p>
                        <p className="mt-1 text-[10.5px] leading-snug text-slate-500">{item.d}</p>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                  <Link
                    href={ingreso}
                    className="group relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-brand via-brand to-brand-dark px-4 py-3.5 text-center text-[13px] font-bold tracking-wide text-white shadow-[0_2px_0_0_rgba(255,255,255,0.15)_inset,0_12px_28px_-10px_rgba(22,74,115,0.65)] ring-1 ring-white/10 transition hover:brightness-[1.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:translate-y-px"
                  >
                    {!reduce && (
                      <span
                        className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-[120%]"
                        aria-hidden
                      />
                    )}
                    <span className="relative">Iniciar sesión</span>
                    <IconChevronRight className="relative h-4 w-4 opacity-90 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={registro}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border-2 border-slate-200/95 bg-white px-4 py-3.5 text-center text-[13px] font-bold text-slate-800 shadow-sm transition hover:border-brand/35 hover:bg-slate-50/90 hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/40 active:translate-y-px"
                  >
                    Crear cuenta
                  </Link>
                </div>

                <p className="mt-5 text-center text-[11px] leading-relaxed text-slate-500">
                  Tras autenticarte, esta ventana desaparece y permanecés en la misma sección.
                </p>

                <div className="mt-8 flex flex-col gap-4 border-t border-slate-200/90 pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href="/atencion"
                    className="inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-brand transition hover:text-brand-dark"
                  >
                    Atención al cliente
                    <IconChevronRight className="h-4 w-4 opacity-70" />
                  </Link>
                  <button
                    type="button"
                    onClick={goHome}
                    className="text-[13px] font-medium text-slate-500 underline-offset-[6px] transition hover:text-slate-800 hover:underline"
                  >
                    Salir al inicio público
                  </button>
                </div>

                <p className="mt-6 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                  Podés tocar fuera de la tarjeta o pulsar Escape para volver al inicio
                </p>
              </div>
            </div>
          </motion.div>
        </div>
    </div>
  );
}
