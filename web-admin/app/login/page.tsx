"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { IconExternal } from "@/components/AdminIcons";
import { portalSiteUrl, publicSiteUrl } from "@/lib/urls";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("jc_admin") === "1") {
      router.replace("/");
    }
  }, [router]);

  function login(e: FormEvent) {
    e.preventDefault();
    if (password === "demo") {
      sessionStorage.setItem("jc_admin", "1");
      router.push("/");
    } else {
      setError("Contraseña incorrecta. Usa: demo");
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b1220] px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(14,165,233,0.18),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(148,163,184,0.12) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
        aria-hidden
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-sky-400/90">JC Constructora</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Consola de operaciones
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
            Acceso restringido al equipo interno. Gestión de solicitudes, contenido del sitio y usuarios del portal.
          </p>
          <span className="mt-4 inline-flex rounded-full border border-slate-700/90 bg-slate-900/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Entorno demo
          </span>
        </div>

        <div className="rounded-2xl border border-slate-700/80 bg-slate-900/75 p-8 shadow-2xl shadow-black/50 backdrop-blur-md">
          <form className="space-y-5" onSubmit={login}>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Contraseña de operador</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-600/90 bg-[#0b1220]/90 px-4 py-3 text-sm text-white outline-none ring-sky-500/30 transition placeholder:text-slate-600 focus:border-sky-500/50 focus:ring-2"
                placeholder="Introducir clave"
                autoComplete="current-password"
              />
            </label>
            {error ? <p className="text-sm font-medium text-rose-400">{error}</p> : null}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-950/40 transition hover:from-sky-400 hover:to-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              Entrar a la consola
            </button>
          </form>
          <p className="mt-5 text-center text-xs text-slate-500">
            Clave de demostración:{" "}
            <code className="rounded-md border border-slate-700 bg-slate-950/80 px-2 py-0.5 font-mono text-sky-300">
              demo
            </code>
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-slate-800/80 pt-8 sm:flex-row sm:justify-center sm:gap-6">
          <a
            href={publicSiteUrl()}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
          >
            Sitio público (clientes)
            <IconExternal className="h-4 w-4 opacity-80" />
          </a>
          <span className="hidden text-slate-600 sm:inline" aria-hidden>
            ·
          </span>
          <a href={`${portalSiteUrl()}/ingreso`} className="text-sm font-medium text-slate-500 transition hover:text-slate-300">
            Portal de registro / ingreso
          </a>
        </div>
      </div>
    </div>
  );
}
