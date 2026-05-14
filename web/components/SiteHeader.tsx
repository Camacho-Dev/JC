"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const navRest = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/blog", label: "Blog" },
  { href: "/testimonios", label: "Testimonios" },
  { href: "/faq", label: "FAQ" },
  { href: "/atencion", label: "Atención" },
  { href: "/contacto", label: "Contacto" },
];

const MENU_CLOSE_MS = 220;

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      className={`h-4 w-4 shrink-0 text-brand/80 transition-transform duration-300 ease-out ${open ? "-rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkArrow() {
  return (
    <svg aria-hidden className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function SiteHeader() {
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const menuWrapRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const homeHref = user ? "/inicio" : "/";
  const homeLabel = user ? "Mi espacio" : "Inicio";
  const links = [{ href: homeHref, label: homeLabel }, ...navRest];

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDesktopMenu = useCallback(() => {
    clearCloseTimer();
    setSiteMenuOpen(true);
  }, [clearCloseTimer]);

  const scheduleCloseDesktopMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setSiteMenuOpen(false);
      closeTimerRef.current = null;
    }, MENU_CLOSE_MS);
  }, [clearCloseTimer]);

  function onLogout() {
    logout();
    router.push("/");
    setMobileOpen(false);
    setSiteMenuOpen(false);
    clearCloseTimer();
  }

  function closeMenus() {
    clearCloseTimer();
    setMobileOpen(false);
    setSiteMenuOpen(false);
  }

  useEffect(() => {
    clearCloseTimer();
    setMobileOpen(false);
    setSiteMenuOpen(false);
  }, [pathname, clearCloseTimer]);

  useEffect(() => {
    if (!siteMenuOpen) return;
    function onDocMouseDown(e: MouseEvent) {
      const el = e.target as Node;
      if (menuWrapRef.current?.contains(el)) return;
      clearCloseTimer();
      setSiteMenuOpen(false);
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [siteMenuOpen, clearCloseTimer]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      clearCloseTimer();
      setMobileOpen(false);
      setSiteMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [clearCloseTimer]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  function onDesktopWrapBlur(e: React.FocusEvent) {
    const next = e.relatedTarget as Node | null;
    requestAnimationFrame(() => {
      if (next && menuWrapRef.current?.contains(next)) return;
      clearCloseTimer();
      setSiteMenuOpen(false);
    });
  }

  const panelEase = reduceMotion ? ([0, 0, 1, 1] as const) : ([0.22, 1, 0.36, 1] as const);
  const dur = reduceMotion ? 0.01 : 0.26;
  const durOut = reduceMotion ? 0.01 : 0.18;

  const panelVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 12,
      scale: reduceMotion ? 1 : 0.97,
      transition: { duration: durOut, ease: [0.4, 0, 1, 1] as const },
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: dur, ease: panelEase },
    },
  };

  const listVariants = {
    hidden: {},
    visible: {
      transition: reduceMotion ? {} : { staggerChildren: 0.045, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: reduceMotion ? 1 : 0, x: reduceMotion ? 0 : -8 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reduceMotion ? 0 : 0.22, ease: panelEase },
    },
  };

  const linkRowClass = (href: string, compact?: boolean) =>
    `group flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
      pathname === href
        ? "bg-brand/[0.09] text-brand"
        : "text-ink/75 hover:bg-cream-deep hover:text-ink"
    } ${compact ? "" : "sm:py-3"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-white/[0.97] shadow-[0_1px_0_rgba(26,45,66,0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-[3.65rem] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-baseline gap-1 font-display text-xl tracking-wide text-brand-dark sm:text-2xl"
          onClick={() => closeMenus()}
        >
          <span className="text-brand">JC</span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70 sm:text-sm sm:tracking-[0.2em]">
            Constructora
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            ref={menuWrapRef}
            className="relative hidden md:block"
            onMouseEnter={openDesktopMenu}
            onMouseLeave={scheduleCloseDesktopMenu}
            onFocusCapture={openDesktopMenu}
            onBlurCapture={onDesktopWrapBlur}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold tracking-tight shadow-sm transition-all duration-200 ${
                siteMenuOpen
                  ? "border-brand/35 bg-white text-ink ring-2 ring-brand/15"
                  : "border-ink/10 bg-cream-deep/40 text-ink hover:border-brand/25 hover:bg-white hover:shadow-md"
              }`}
              aria-expanded={siteMenuOpen}
              aria-haspopup="true"
              aria-controls="site-nav-menu"
              id="site-nav-menu-button"
              onClick={() => setSiteMenuOpen((v) => !v)}
            >
              Explorar el sitio
              <ChevronDown open={siteMenuOpen} />
            </button>

            {/* Puente invisible para mantener hover entre botón y panel */}
            <div
              className={`absolute right-0 top-full z-[59] h-3 w-full min-w-[12rem] ${siteMenuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
              aria-hidden
            />

            <motion.div
              id="site-nav-menu"
              role="menu"
              aria-labelledby="site-nav-menu-button"
              className="absolute right-0 top-[calc(100%+0.65rem)] z-[60] w-[min(100vw-2rem,20.5rem)] origin-top-right"
              initial={false}
              animate={siteMenuOpen ? "visible" : "hidden"}
              variants={panelVariants}
              style={{ pointerEvents: siteMenuOpen ? "auto" : "none" }}
            >
              <div className="overflow-hidden rounded-2xl border border-ink/[0.06] bg-white shadow-[0_24px_48px_-12px_rgba(26,45,66,0.18),0_0_0_1px_rgba(30,90,140,0.06)] ring-1 ring-black/[0.03]">
                <div className="h-0.5 bg-gradient-to-r from-brand via-brand-light to-brand-dark/80" aria-hidden />
                <div className="max-h-[min(72vh,26rem)] overflow-y-auto overscroll-contain px-3 py-3">
                  <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">Navegación</p>
                  <motion.ul className="flex flex-col gap-0.5" variants={listVariants} initial="hidden" animate={siteMenuOpen ? "visible" : "hidden"}>
                    {links.map((l) => (
                      <motion.li key={`${l.href}-${l.label}`} variants={itemVariants}>
                        <Link href={l.href} role="menuitem" className={linkRowClass(l.href)} onClick={() => closeMenus()}>
                          <span>{l.label}</span>
                          <LinkArrow />
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/cotizar"
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(30,90,140,0.55)] transition hover:bg-brand-dark hover:shadow-md"
              onClick={() => closeMenus()}
            >
              Cotizar
            </Link>
            {user ? (
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full border border-ink/12 px-4 py-2 text-sm font-medium text-ink/85 transition hover:border-ink/20 hover:bg-cream-deep"
              >
                Salir ({user.nombre.split(" ")[0]})
              </button>
            ) : (
              <>
                <Link
                  href="/ingreso"
                  className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand/35 hover:bg-cream-deep"
                  onClick={() => closeMenus()}
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/registro"
                  className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/92 hover:shadow-md"
                  onClick={() => closeMenus()}
                >
                  Crear cuenta
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-brand/15 bg-white/80 transition hover:border-brand/30 hover:bg-cream-deep md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="site-nav-mobile"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span className={`h-0.5 w-5 origin-center bg-ink transition duration-200 ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition duration-200 ${mobileOpen ? "scale-x-0 opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 origin-center bg-ink transition duration-200 ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            key="mobile-nav"
            id="site-nav-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduceMotion ? { duration: 0.15 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-brand/10 bg-white shadow-[0_12px_24px_-16px_rgba(26,45,66,0.12)] md:hidden"
          >
            <motion.div
              initial={reduceMotion ? false : { y: -8, opacity: 0.85 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="px-4 py-4"
            >
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">Menú del sitio</p>
              <nav aria-label="Principal">
                <ul className="flex flex-col gap-1">
                  {links.map((l, idx) => (
                    <motion.li
                      key={`m-${l.href}-${l.label}`}
                      initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduceMotion ? 0 : 0.04 + idx * 0.035, duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link href={l.href} className={linkRowClass(l.href, true)} onClick={() => closeMenus()}>
                        <span>{l.label}</span>
                        <LinkArrow />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 flex flex-col gap-2 border-t border-brand/10 pt-4">
                <Link
                  href="/cotizar"
                  className="rounded-full bg-brand py-3 text-center text-sm font-semibold text-white shadow-md transition active:scale-[0.99] hover:bg-brand-dark"
                  onClick={() => closeMenus()}
                >
                  Cotizar
                </Link>
                {user ? (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="rounded-xl border border-ink/12 py-3 text-center text-sm font-medium text-ink/80 transition hover:bg-cream-deep"
                  >
                    Salir ({user.nombre.split(" ")[0]})
                  </button>
                ) : (
                  <>
                    <Link
                      href="/ingreso"
                      className="rounded-full border border-ink/15 py-3 text-center text-sm font-semibold text-ink transition hover:bg-cream-deep"
                      onClick={() => closeMenus()}
                    >
                      Iniciar sesión
                    </Link>
                    <Link
                      href="/registro"
                      className="rounded-full bg-ink py-3 text-center text-sm font-semibold text-white transition hover:bg-ink/92"
                      onClick={() => closeMenus()}
                    >
                      Crear cuenta
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
