"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { SpamGuardFields } from "@/components/SpamGuardFields";
import { WHATSAPP } from "@/lib/data";
import { honeypotFilled, MIN_FORM_MS } from "@/lib/formSpamGuard";
import { createRequest } from "@/lib/jcApi";

export default function CotizarPage() {
  const t0 = useRef(Date.now());
  const [msg, setMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (honeypotFilled(fd)) {
      setMsg("No se pudo validar el envío. Intenta de nuevo.");
      return;
    }
    if (Date.now() - t0.current < MIN_FORM_MS) {
      setMsg("Espera un momento antes de enviar.");
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    setMsg("");
    try {
      await createRequest({
        type: "cotizar",
        nombre: String(fd.get("nombre") ?? ""),
        email: String(fd.get("email") ?? ""),
        telefono: String(fd.get("tel") ?? "") || undefined,
        tipoProyecto: String(fd.get("tipo") ?? "") || undefined,
        presupuesto: String(fd.get("presupuesto") ?? "") || undefined,
        mensaje: String(fd.get("mensaje") ?? ""),
        meta: fd.get("archivos") ? "Archivos adjuntos (solo demo en navegador)" : undefined,
      });
      setMsg(
        "Cotización recibida. El equipo la verá en el panel administrativo (puerto 3010). Te contactaremos en menos de 24 h hábiles.",
      );
      e.currentTarget.reset();
      t0.current = Date.now();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error al enviar.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div data-reveal className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">Conversión</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Solicitar cotización</h1>
      <p className="mt-3 text-ink/75">
        Completa el formulario o escríbenos por WhatsApp. Tiempo de respuesta estimado:{" "}
        <strong>menos de 24 h hábiles</strong>.
      </p>
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex rounded-full border-2 border-emerald-500 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
      >
        WhatsApp directo
      </a>

      <form
        className="relative mt-10 space-y-4 rounded-2xl border border-brand/10 bg-white p-6 shadow-sm"
        onSubmit={(ev) => void onSubmit(ev)}
      >
        <SpamGuardFields />
        <label className="block text-sm font-medium text-ink">
          Nombre completo
          <input required name="nombre" className="mt-1 w-full rounded-lg border border-brand/15 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-ink">
          Correo
          <input required type="email" name="email" className="mt-1 w-full rounded-lg border border-brand/15 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-ink">
          Teléfono
          <input type="tel" name="tel" className="mt-1 w-full rounded-lg border border-brand/15 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-ink">
          Tipo de proyecto
          <select required name="tipo" className="mt-1 w-full rounded-lg border border-brand/15 px-3 py-2">
            <option value="">Selecciona…</option>
            <option>Obra nueva residencial</option>
            <option>Comercial / oficinas</option>
            <option>Remodelación</option>
            <option>Otro</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-ink">
          Presupuesto orientativo (USD)
          <select name="presupuesto" className="mt-1 w-full rounded-lg border border-brand/15 px-3 py-2">
            <option value="">Prefiero no indicar</option>
            <option>50k – 100k</option>
            <option>100k – 250k</option>
            <option>250k – 500k</option>
            <option>500k+</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-ink">
          Mensaje
          <textarea required name="mensaje" rows={4} className="mt-1 w-full rounded-lg border border-brand/15 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-ink">
          Adjuntar archivos (planos, fotos)
          <input type="file" name="archivos" multiple className="mt-1 w-full text-sm" />
        </label>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {submitting ? "Enviando…" : "Enviar cotización"}
        </button>
        {msg && <p className="text-center text-sm text-brand">{msg}</p>}
      </form>
      <p className="mt-6 text-center text-sm text-ink/60">
        ¿Prefieres llamar?{" "}
        <Link href="/contacto" className="font-semibold text-brand hover:underline">
          Ver contacto
        </Link>
      </p>
    </div>
  );
}
