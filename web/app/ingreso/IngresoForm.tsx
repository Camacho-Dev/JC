"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { heroImages, projects } from "@/lib/data";

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/inicio";
  return raw;
}

function buildLoginBackgrounds(): string[] {
  const extra = projects[0]?.gallery?.[1];
  const list = [...heroImages, extra ?? heroImages[0]];
  return Array.from(new Set(list));
}

export function IngresoForm() {
  const { ready, user, login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const reduceMotion = useReducedMotion();

  const slides = useMemo(() => buildLoginBackgrounds(), []);
  const [slide, setSlide] = useState(0);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!ready || !user) return;
    router.replace(next);
  }, [ready, user, next, router]);

  useEffect(() => {
    if (reduceMotion || slides.length < 2) return;
    const id = window.setInterval(() => {
      setSlide((i) => (i + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [reduceMotion, slides.length]);

  useEffect(() => {
    if (reduceMotion) setSlide(0);
  }, [reduceMotion]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    try {
      await login(email, password);
      router.replace(next);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "No se pudo ingresar.");
    }
  }

  const panel = (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {slides.map((src, i) => (
          <Image
            key={src + i}
            src={src}
            alt=""
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-[1400ms] ease-out motion-reduce:transition-none ${
              i === slide ? "opacity-100" : "opacity-0"
            }`}
            priority={i === 0}
            aria-hidden
          />
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ink/[0.88] via-ink/[0.78] to-brand/[0.55]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4] mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 0, transparent 45%), radial-gradient(circle at 80% 60%, rgba(45,122,184,0.25) 0, transparent 40%)`,
        }}
        aria-hidden
      />
    </>
  );

  if (!ready) {
    return (
      <div className="relative flex min-h-[min(100dvh,52rem)] flex-1 items-center justify-center px-4 py-16">
        {panel}
        <p className="relative z-10 text-sm font-medium text-white/80">Cargando…</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="relative flex min-h-[min(100dvh,52rem)] flex-1 flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        {panel}
        <p className="relative z-10 text-sm text-white/85">Redirigiendo…</p>
        <button
          type="button"
          className="relative z-10 text-sm font-semibold text-brand-light underline decoration-white/30 underline-offset-4 hover:text-white"
          onClick={() => router.replace(next)}
        >
          Continuar
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[min(100dvh,52rem)] flex-1 flex-col justify-center px-4 py-14 sm:px-6 sm:py-20">
      {panel}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div className="max-w-xl text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-light/95">Área de clientes</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-sm sm:text-5xl">
            Iniciar sesión
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/88 sm:text-lg">
            Accede a tu espacio para ver el portafolio filtrado cuando aplique, cotizar y seguir en contacto con el
            equipo.
          </p>
          <ul className="mt-8 space-y-3.5 text-sm leading-relaxed text-white/78">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-light" aria-hidden />
              Misma cuenta que usas en este sitio (demo en este entorno).
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-light" aria-hidden />
              Sin cuenta aún: regístrate en un minuto.
            </li>
          </ul>
          <p className="mt-10 text-sm text-white/65">
            ¿Solo quieres información?{" "}
            <Link href="/" className="font-semibold text-brand-light hover:text-white hover:underline">
              Volver al inicio público
            </Link>
          </p>
          {!reduceMotion && slides.length > 1 ? (
            <div className="mt-8 flex gap-1.5" aria-hidden>
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${i === slide ? "w-6 bg-white" : "w-1.5 bg-white/35"}`}
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/[0.97] p-6 shadow-[0_25px_80px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8">
          <form className="space-y-5" onSubmit={(ev) => void onSubmit(ev)}>
            <label className="block text-sm font-semibold text-ink">
              Correo
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand/15 bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none ring-brand/20 transition focus:border-brand/40 focus:ring-2"
                autoComplete="email"
              />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Contraseña
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand/15 bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none ring-brand/20 transition focus:border-brand/40 focus:ring-2"
                autoComplete="current-password"
              />
            </label>
            {err ? <p className="text-sm font-medium text-rose-600">{err}</p> : null}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-brand to-brand-dark py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:from-brand-light hover:to-brand hover:shadow-brand/35"
            >
              Entrar
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-ink/65">
            ¿No tienes cuenta?{" "}
            <Link
              href={`/registro?next=${encodeURIComponent(next)}`}
              className="font-bold text-brand hover:text-brand-dark hover:underline"
            >
              Crear cuenta
            </Link>
          </p>
          <p className="mt-5 rounded-xl border border-brand/10 bg-cream-deep/80 px-3 py-3 text-center text-[11px] leading-relaxed text-ink/55">
            Demo:{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-ink/80">portal@jcconstructora.com</code>{" "}
            / <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-ink/80">portal123</code>
          </p>
        </div>
      </div>
    </div>
  );
}
