"use client";

import { FormEvent, useRef, useState } from "react";
import { SpamGuardFields } from "@/components/SpamGuardFields";
import { honeypotFilled, MIN_FORM_MS } from "@/lib/formSpamGuard";
import { createRequest } from "@/lib/jcApi";

export function CotizarMiniForm({ serviceLabel }: { serviceLabel?: string }) {
  const t0 = useRef(Date.now());
  const [msg, setMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (honeypotFilled(fd)) {
      setMsg("Envío no válido.");
      return;
    }
    if (Date.now() - t0.current < MIN_FORM_MS) {
      setMsg("Espera un momento.");
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    setMsg("");
    try {
      await createRequest({
        type: "servicio",
        nombre: String(fd.get("nombre") ?? ""),
        email: String(fd.get("email") ?? ""),
        mensaje: String(fd.get("mensaje") ?? ""),
        servicio: serviceLabel,
      });
      setMsg("Solicitud registrada. El equipo la verá en el panel admin (API).");
      e.currentTarget.reset();
      t0.current = Date.now();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error al enviar.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="relative mt-4 space-y-3" onSubmit={(ev) => void onSubmit(ev)}>
      <SpamGuardFields />
      {serviceLabel && <input type="hidden" name="servicio" value={serviceLabel} />}
      <input
        required
        name="nombre"
        placeholder="Nombre"
        className="w-full rounded-lg border border-brand/15 bg-white px-3 py-2 text-sm"
      />
      <input
        required
        type="email"
        name="email"
        placeholder="Correo"
        className="w-full rounded-lg border border-brand/15 bg-white px-3 py-2 text-sm"
      />
      <textarea
        required
        name="mensaje"
        rows={3}
        placeholder="Mensaje"
        className="w-full rounded-lg border border-brand/15 bg-white px-3 py-2 text-sm"
      />
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {submitting ? "Enviando…" : "Enviar"}
      </button>
      {msg && <p className="text-xs text-brand">{msg}</p>}
    </form>
  );
}
