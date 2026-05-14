"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  IconActivity,
  IconExternal,
  IconLogout,
  IconNavDashboard,
  IconNavGlobe,
  IconNavHeadset,
  IconNavInbox,
  IconNavLayers,
  IconNavUsers,
} from "@/components/AdminIcons";
import { fetchStats } from "@/lib/api";
import { publicSiteUrl } from "@/lib/urls";

const nav = [
  { href: "/", label: "Resumen", hint: "Indicadores", Icon: IconNavDashboard },
  { href: "/solicitudes", label: "Solicitudes", hint: "Bandeja", Icon: IconNavInbox },
  { href: "/representantes", label: "Representantes", hint: "Chat con clientes", Icon: IconNavHeadset },
  { href: "/contenido", label: "Sitio público", hint: "Medios", Icon: IconNavGlobe },
  { href: "/proyectos", label: "Proyectos × cliente", hint: "Clasificación", Icon: IconNavLayers },
  { href: "/usuarios", label: "Usuarios portal", hint: "Cuentas", Icon: IconNavUsers },
] as const;

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Resumen operativo", subtitle: "Vista general de solicitudes, usuarios y accesos." },
  "/solicitudes": { title: "Solicitudes", subtitle: "Gestión de cotizaciones, contacto y formularios." },
  "/representantes": {
    title: "Representantes — soporte en vivo",
    subtitle: "Clientes que pidieron hablar con un representante; respondé desde aquí.",
  },
  "/contenido": { title: "Contenido del sitio público", subtitle: "Imágenes del inicio y sección Nosotros." },
  "/proyectos": { title: "Proyectos por cliente", subtitle: "Etiquetas mostradas en la galería del sitio." },
  "/usuarios": { title: "Usuarios del portal", subtitle: "Altas y vínculo con cliente de obra." },
};

function pageHeading(path: string) {
  return PAGE_META[path] ?? { title: "Panel", subtitle: "JC Constructora — operaciones" };
}

export function AdminChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [stats, setStats] = useState({ pendientes: 0, usuariosOnline: 0, soportePendiente: 0 });
  const [clock, setClock] = useState("");

  const heading = useMemo(() => pageHeading(pathname), [pathname]);

  useEffect(() => {
    const ok = sessionStorage.getItem("jc_admin") === "1";
    if (!ok) {
      router.replace("/login");
      return;
    }
    setReady(true);
  }, [router]);

  useEffect(() => {
    const t = setInterval(() => {
      setClock(
        new Date().toLocaleTimeString("es-DO", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      );
    }, 1000);
    setClock(new Date().toLocaleTimeString("es-DO", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    async function tick() {
      try {
        const s = await fetchStats();
        if (!cancelled)
          setStats({
            pendientes: s.pendientes,
            usuariosOnline: s.usuariosOnline,
            soportePendiente: s.soportePendiente ?? 0,
          });
      } catch {
        /* demo */
      }
    }
    tick();
    const t = setInterval(tick, 4000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, [ready]);

  if (!ready) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0b1220] text-slate-300">
        <div
          className="h-10 w-10 rounded-full border-2 border-slate-600 border-t-sky-400 motion-safe:animate-spin"
          aria-hidden
        />
        <p className="text-sm font-medium tracking-wide text-slate-400">Cargando consola…</p>
      </div>
    );
  }

  function logout() {
    sessionStorage.removeItem("jc_admin");
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 antialiased">
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[17.5rem] flex-col border-r border-slate-800/90 bg-[#0b1220] text-slate-200 shadow-2xl shadow-black/40 lg:flex">
          <div className="border-b border-slate-800/90 px-5 py-6">
            <Link href="/" className="group block">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-sky-400/90">JC Constructora</p>
              <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white transition group-hover:text-sky-100">
                Consola de operaciones
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">Panel interno · entorno demo</p>
            </Link>
          </div>

          <div className="px-4 pt-4">
            <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">Menú principal</p>
          </div>
          <nav className="flex flex-1 flex-col gap-0.5 px-3 py-3">
            {nav.map((item) => {
              const active = pathname === item.href;
              const Icon = item.Icon;
              const badge =
                item.href === "/representantes" && stats.soportePendiente > 0 ? stats.soportePendiente : 0;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    active
                      ? "border-l-2 border-sky-400 bg-gradient-to-r from-sky-500/[0.14] to-transparent text-white shadow-sm shadow-sky-950/20"
                      : "border-l-2 border-transparent text-slate-400 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-[1.125rem] w-[1.125rem] ${active ? "text-sky-400" : "text-slate-500 group-hover:text-sky-300/90"}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="block font-semibold leading-snug">{item.label}</span>
                      {badge > 0 ? (
                        <span className="inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white ring-2 ring-[#0b1220]">
                          {badge > 99 ? "99+" : badge}
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-normal text-slate-500 group-hover:text-slate-400">
                      {item.hint}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto border-t border-slate-800/90 p-4">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <IconActivity className="h-3.5 w-3.5 text-sky-500/80" />
              Actividad
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2">
                <p className="text-[9px] font-medium uppercase tracking-wide text-slate-500">Pendientes</p>
                <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-amber-300">
                  {stats.pendientes}
                </p>
              </div>
              <div className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2">
                <p className="text-[9px] font-medium uppercase tracking-wide text-slate-500">En línea</p>
                <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-emerald-300">
                  {stats.usuariosOnline}
                </p>
              </div>
              <div className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2">
                <p className="text-[9px] font-medium uppercase tracking-wide text-slate-500">Soporte</p>
                <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-sky-300">
                  {stats.soportePendiente}
                </p>
              </div>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-slate-600">Actualización cada 4 s · API demo</p>
          </div>
        </aside>

        <div className="flex flex-1 flex-col lg:pl-[17.5rem]">
          <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h1 className="truncate font-display text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                    {heading.title}
                  </h1>
                  <span className="hidden font-mono text-xs text-slate-400 sm:inline tabular-nums">{clock}</span>
                </div>
                <p className="mt-0.5 max-w-2xl text-xs text-slate-500 sm:text-sm">{heading.subtitle}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:inline">
                  Sesión local
                </span>
                <a
                  href={publicSiteUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:bg-sky-50/80 hover:text-sky-900"
                >
                  Sitio público
                  <IconExternal className="h-3.5 w-3.5 text-slate-400" />
                </a>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-slate-900/15 transition hover:bg-slate-800"
                >
                  <IconLogout className="h-3.5 w-3.5 opacity-90" />
                  Cerrar sesión
                </button>
              </div>
            </div>
          </header>

          <div className="border-b border-slate-200/90 bg-white/70 px-4 py-2.5 backdrop-blur-sm lg:hidden">
            <p className="mb-2 text-center font-mono text-[10px] text-slate-400 tabular-nums">{clock}</p>
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active ? "bg-slate-900 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <main className="relative flex-1 bg-slate-100 bg-[radial-gradient(ellipse_100%_60%_at_50%_-8%,rgba(14,165,233,0.07),transparent)]">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</div>
          </main>

          <footer className="border-t border-slate-200/90 bg-white/80 py-3 text-center text-[10px] text-slate-500 backdrop-blur-sm">
            JC Constructora · consola administrativa (demo) · API{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-slate-600">3040</code>
          </footer>
        </div>
      </div>
    </div>
  );
}
