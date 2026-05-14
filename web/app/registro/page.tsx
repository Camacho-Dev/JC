"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpamGuardFields } from "@/components/SpamGuardFields";
import { useAuth } from "@/contexts/AuthContext";
import { honeypotFilled, MIN_FORM_MS } from "@/lib/formSpamGuard";

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/inicio";
  return raw;
}

function RegistroInner() {
  const { ready, user, register } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const t0 = useRef(Date.now());

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [edad, setEdad] = useState("");
  const [msg, setMsg] = useState("");
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!ready || !user) return;
    router.replace(next);
  }, [ready, user, next, router]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("");
    const fd = new FormData(e.currentTarget);
    if (honeypotFilled(fd)) {
      setMsg("No se pudo validar el registro.");
      return;
    }
    if (Date.now() - t0.current < MIN_FORM_MS) {
      setMsg("Espera un momento antes de enviar.");
      return;
    }
    if (!acceptPrivacy) {
      setMsg("Debes aceptar la política de privacidad.");
      return;
    }
    const edadNum = Number(edad);
    if (!Number.isFinite(edadNum) || edadNum < 18) {
      setMsg("Debes tener al menos 18 años.");
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    try {
      await register({ nombre, email, password, edad: Math.round(edadNum) });
      router.replace(next);
    } catch (ex) {
      setMsg(ex instanceof Error ? ex.message : "No se pudo registrar.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center px-4 text-center text-sm text-ink/60">
        Cargando…
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 px-4 text-center text-sm text-ink/60">
        <p>Redirigiendo…</p>
        <button type="button" className="text-xs text-brand underline" onClick={() => router.replace(next)}>
          Continuar
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-brand/10 bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-brand">Nueva cuenta</p>
        <h1 className="mt-2 font-display text-3xl text-ink">Crear cuenta</h1>
        <p className="mt-2 text-sm text-ink/65">
          El administrador puede asociarte a un cliente de obra para filtrar proyectos en tu panel.
        </p>
        <form className="relative mt-6 space-y-4" onSubmit={(ev) => void onSubmit(ev)}>
          <SpamGuardFields />
          <input
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre completo"
            className="w-full rounded-lg border border-brand/15 px-3 py-2"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Correo"
            className="w-full rounded-lg border border-brand/15 px-3 py-2"
          />
          <input
            required
            type="number"
            min={18}
            max={120}
            inputMode="numeric"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            placeholder="Edad (mín. 18)"
            className="w-full rounded-lg border border-brand/15 px-3 py-2"
          />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            className="w-full rounded-lg border border-brand/15 px-3 py-2"
          />
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/75">
            <input
              type="checkbox"
              checked={acceptPrivacy}
              onChange={(e) => setAcceptPrivacy(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 rounded border-brand/30 text-brand focus:ring-brand"
            />
            <span>
              Acepto la{" "}
              <Link href="/privacidad" className="font-semibold text-brand underline-offset-2 hover:underline">
                política de privacidad
              </Link>{" "}
              (versión demo).
            </span>
          </label>
          {msg && <p className="text-sm text-rose-600">{msg}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-brand py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {submitting ? "Creando cuenta…" : "Crear y entrar"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-ink/60">
          ¿Ya tienes cuenta?{" "}
          <Link href={`/ingreso?next=${encodeURIComponent(next)}`} className="font-semibold text-brand hover:underline">
            Iniciar sesión
          </Link>
        </p>
        <p className="mt-3 text-center text-sm">
          <Link href="/" className="text-ink/55 hover:text-brand hover:underline">
            Volver al sitio público
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegistroPage() {
  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <Suspense
        fallback={
          <div className="flex min-h-[40vh] items-center justify-center text-sm text-ink/60">Cargando…</div>
        }
      >
        <RegistroInner />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
