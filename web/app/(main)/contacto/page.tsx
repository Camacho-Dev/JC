"use client";

import { FormEvent, useRef, useState } from "react";
import { SpamGuardFields } from "@/components/SpamGuardFields";
import { CONTACT, WHATSAPP } from "@/lib/data";
import { honeypotFilled, MIN_FORM_MS } from "@/lib/formSpamGuard";
import { createRequest } from "@/lib/jcApi";

export default function ContactoPage() {
  const t0 = useRef(Date.now());
  const [msg, setMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (honeypotFilled(fd)) {
      setMsg("No se pudo validar el envío.");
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
        type: "contacto",
        nombre: String(fd.get("nombre") ?? ""),
        email: String(fd.get("email") ?? ""),
        mensaje: String(fd.get("mensaje") ?? ""),
      });
      setMsg("Mensaje enviado. Aparecerá en el panel administrativo (API demo).");
      e.currentTarget.reset();
      t0.current = Date.now();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error al enviar.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div data-reveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl text-ink md:text-5xl">Contacto</h1>
      <p className="mt-3 max-w-2xl text-ink/75">Formulario, WhatsApp, datos y mapa. Redes al pie.</p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <ul className="space-y-4 rounded-2xl border border-brand/10 bg-white p-6 shadow-sm">
            <li>
              <p className="text-xs font-bold uppercase text-brand">Teléfono</p>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="text-lg text-ink hover:text-brand">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <p className="text-xs font-bold uppercase text-brand">Email</p>
              <a href={`mailto:${CONTACT.email}`} className="text-lg text-ink hover:text-brand">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <p className="text-xs font-bold uppercase text-brand">Dirección</p>
              <p className="text-ink/80">{CONTACT.address}</p>
            </li>
            <li>
              <a
                href={WHATSAPP}
                className="inline-flex rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir WhatsApp
              </a>
            </li>
            <li className="flex gap-3 pt-2">
              <a href="#" className="text-sm font-semibold text-brand hover:underline">
                Instagram
              </a>
              <a href="#" className="text-sm font-semibold text-brand hover:underline">
                LinkedIn
              </a>
            </li>
          </ul>
          <div className="mt-6 aspect-video overflow-hidden rounded-2xl border border-brand/10 bg-cream-deep">
            <iframe title="Mapa" src={CONTACT.mapsEmbed} className="h-full w-full border-0" loading="lazy" />
          </div>
        </div>

        <form
          className="relative rounded-2xl border border-brand/10 bg-cream-deep p-6 shadow-sm"
          onSubmit={(ev) => void onSubmit(ev)}
        >
          <SpamGuardFields />
          <h2 className="text-lg font-bold text-ink">Escríbenos</h2>
          <div className="mt-4 space-y-3">
            <input
              required
              name="nombre"
              placeholder="Nombre"
              className="w-full rounded-lg border border-brand/15 bg-white px-3 py-2"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Correo"
              className="w-full rounded-lg border border-brand/15 bg-white px-3 py-2"
            />
            <textarea
              required
              name="mensaje"
              rows={4}
              placeholder="Mensaje"
              className="w-full rounded-lg border border-brand/15 bg-white px-3 py-2"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-brand py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
            >
              {submitting ? "Enviando…" : "Enviar"}
            </button>
            {msg && <p className="text-sm text-brand">{msg}</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
