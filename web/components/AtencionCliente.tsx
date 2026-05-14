"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { createSupportThread, fetchClientSupportMessages, postClientSupportMessage, type SupportMessage } from "@/lib/supportApi";

const STORAGE_ID = "jc_support_thread_id";
const STORAGE_TOKEN = "jc_support_thread_token";

const SOPORTE_FAQ = [
  {
    q: "¿Tengo que pagar algo solo por pedir una cotización?",
    a: "No. Cotizar o hablar con un representante no genera cargo. Los pagos de obra se acuerdan por escrito y por hitos, nunca por adelantado total sin contrato claro.",
  },
  {
    q: "¿Cómo sé que mi dinero está protegido si avanzamos con una obra?",
    a: "Trabajamos con contrato, alcance definido y facturación alineada a hitos de avance. Podés revisar referencias en el portafolio y pedir documentación antes de firmar.",
  },
  {
    q: "¿Qué pasa si cambio de opinión después de enviar un formulario?",
    a: "Los formularios son informativos: no debitamos tarjetas ni reservamos fondos desde la web. Un asesor te contacta para aclarar dudas sin compromiso.",
  },
  {
    q: "¿Cuánto tardan en responder si escribo por aquí o por el chat?",
    a: "En horario laboral habitualmente respondemos en el mismo día. Fuera de horario, dejá tu mensaje y un representante retoma en la siguiente franja.",
  },
  {
    q: "¿Mis datos y conversaciones son confidenciales?",
    a: "Sí. La información que compartís se usa solo para asesorarte y coordinar obra. En producción, el acceso queda restringido al equipo autorizado.",
  },
  {
    q: "¿Puedo seguir la conversación si cierro el navegador?",
    a: "En este dispositivo guardamos un enlace seguro a tu chat para que puedas retomarlo. Si borrás datos del sitio, podés iniciar un hilo nuevo y mencionar tu correo anterior.",
  },
];

function formatMsgTime(ts: number) {
  return new Date(ts).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
}

export function AtencionCliente() {
  const { user, ready } = useAuth();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [primerMensaje, setPrimerMensaje] = useState("");
  const [threadId, setThreadId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [pollErr, setPollErr] = useState<string | null>(null);
  const [formErr, setFormErr] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    if (user) {
      setNombre((n) => (n.trim() ? n : user.nombre));
      setEmail((e) => (e.trim() ? e : user.email));
    }
  }, [ready, user]);

  useEffect(() => {
    try {
      const id = localStorage.getItem(STORAGE_ID);
      const tok = localStorage.getItem(STORAGE_TOKEN);
      if (id && tok) {
        setThreadId(id);
        setToken(tok);
      }
    } catch {
      /* */
    }
  }, []);

  const persistThread = useCallback((id: string, tok: string) => {
    try {
      localStorage.setItem(STORAGE_ID, id);
      localStorage.setItem(STORAGE_TOKEN, tok);
    } catch {
      /* */
    }
    setThreadId(id);
    setToken(tok);
  }, []);

  const clearThread = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_ID);
      localStorage.removeItem(STORAGE_TOKEN);
    } catch {
      /* */
    }
    setThreadId(null);
    setToken(null);
    setMessages([]);
    setDraft("");
    setPollErr(null);
  }, []);

  const refreshMessages = useCallback(async () => {
    if (!threadId || !token) return;
    try {
      const data = await fetchClientSupportMessages(threadId, token);
      setMessages(data.messages);
      setPollErr(null);
    } catch {
      setPollErr("No se pudo sincronizar el chat. Si reiniciaste el servidor demo, iniciá una conversación nueva.");
    }
  }, [threadId, token]);

  useEffect(() => {
    if (!threadId || !token) return;
    refreshMessages();
    const t = setInterval(refreshMessages, 3200);
    return () => clearInterval(t);
  }, [threadId, token, refreshMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  async function iniciarChat(e: React.FormEvent) {
    e.preventDefault();
    setFormErr(null);
    setLoading(true);
    try {
      const row = await createSupportThread({
        nombre: nombre.trim(),
        email: email.trim(),
        mensaje: primerMensaje.trim(),
        userId: user?.id ?? null,
      });
      persistThread(row.id, row.token);
      setPrimerMensaje("");
      const data = await fetchClientSupportMessages(row.id, row.token);
      setMessages(data.messages);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : "No se pudo iniciar el chat.");
    } finally {
      setLoading(false);
    }
  }

  async function enviarMensaje(e: React.FormEvent) {
    e.preventDefault();
    if (!threadId || !token || !draft.trim()) return;
    setLoading(true);
    setFormErr(null);
    try {
      await postClientSupportMessage(threadId, token, draft.trim());
      setDraft("");
      await refreshMessages();
    } catch {
      setFormErr("No se pudo enviar el mensaje.");
    } finally {
      setLoading(false);
    }
  }

  const chatActivo = Boolean(threadId && token);

  const tituloChat = useMemo(() => {
    if (!messages.length) return "Conversación con representante";
    return "Tu conversación";
  }, [messages.length]);

  return (
    <div data-reveal className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand/90">Atención al cliente</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">Confianza y soporte</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
        Queremos que te sientas tranquilo: pedir información o cotizar no implica pagos ocultos. Acá resolvemos dudas
        frecuentes y, si lo necesitás, te conectamos con un representante que responde desde nuestra consola interna.
      </p>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          {
            t: "Sin sorpresas en el bolsillo",
            d: "Las cotizaciones y el chat son gratuitos. Los acuerdos económicos van por contrato y hitos de obra, con documentación clara.",
          },
          {
            t: "Representante humano",
            d: "Un integrante del equipo lee tu caso y responde por el mismo hilo. Si iniciás sesión, podemos reconocer tu cuenta en el panel.",
          },
          {
            t: "Transparencia",
            d: "Podés combinar este canal con WhatsApp o formulario de contacto. Guardamos el hilo en este navegador para que retomes cuando quieras.",
          },
        ].map((card) => (
          <div
            key={card.t}
            className="rounded-2xl border border-brand/12 bg-gradient-to-br from-white to-cream-deep/40 p-5 shadow-sm"
          >
            <p className="font-display text-lg text-ink">{card.t}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/68">{card.d}</p>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl text-ink md:text-3xl">Preguntas que recibimos seguido</h2>
        <p className="mt-2 text-sm text-ink/65">Si tu duda no está acá, usá el chat abajo o visitá la{" "}
          <Link href="/faq" className="font-semibold text-brand underline-offset-2 hover:underline">
            FAQ general
          </Link>
          .
        </p>
        <div className="mt-6 space-y-3">
          {SOPORTE_FAQ.map((item) => (
            <details key={item.q} className="rounded-xl border border-brand/10 bg-white p-4 shadow-sm">
              <summary className="cursor-pointer font-semibold text-ink">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl border border-brand/15 bg-white/95 p-6 shadow-lg shadow-brand/[0.06] backdrop-blur-sm sm:p-8">
        <div className="flex flex-col gap-2 border-b border-brand/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink">Hablar con un representante</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">
              Escribí tu consulta: en la consola administrativa verán que hay un cliente en espera y podrán responderte
              por este mismo chat (demo en tiempo casi real).
            </p>
          </div>
          {chatActivo ? (
            <button
              type="button"
              onClick={clearThread}
              className="shrink-0 rounded-xl border border-brand/20 bg-cream-deep/50 px-4 py-2 text-xs font-semibold text-ink/80 transition hover:border-brand/40 hover:bg-white"
            >
              Iniciar conversación nueva
            </button>
          ) : null}
        </div>

        {formErr ? (
          <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{formErr}</p>
        ) : null}
        {pollErr ? (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{pollErr}</p>
        ) : null}

        {!chatActivo ? (
          <form onSubmit={iniciarChat} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="font-semibold text-ink">Nombre</span>
                <input
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-brand/15 bg-white px-3 py-2.5 text-ink outline-none ring-brand/0 transition focus:border-brand/40 focus:ring-4 focus:ring-brand/12"
                />
              </label>
              <label className="block text-sm">
                <span className="font-semibold text-ink">Correo</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-brand/15 bg-white px-3 py-2.5 text-ink outline-none ring-brand/0 transition focus:border-brand/40 focus:ring-4 focus:ring-brand/12"
                />
              </label>
            </div>
            <label className="block text-sm">
              <span className="font-semibold text-ink">¿En qué podemos ayudarte?</span>
              <textarea
                required
                rows={4}
                value={primerMensaje}
                onChange={(e) => setPrimerMensaje(e.target.value)}
                placeholder="Ej.: quiero entender plazos de una remodelación aprox. 120 m², sin compromiso todavía."
                className="mt-1.5 w-full resize-y rounded-xl border border-brand/15 bg-white px-3 py-2.5 text-ink outline-none ring-brand/0 transition focus:border-brand/40 focus:ring-4 focus:ring-brand/12"
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-brand px-5 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md shadow-brand/20 transition hover:bg-brand-dark disabled:opacity-60"
              >
                {loading ? "Conectando…" : "Iniciar chat con representante"}
              </button>
              <span className="text-xs text-ink/55">
                Al enviar, el equipo recibe una notificación en el panel interno.
              </span>
            </div>
          </form>
        ) : (
          <div className="mt-6 flex flex-col">
            <p className="text-sm font-semibold text-ink">{tituloChat}</p>
            <p className="text-xs text-ink/55">Los mensajes se actualizan solos cada pocos segundos.</p>
            <div className="mt-4 max-h-[min(420px,55vh)] space-y-3 overflow-y-auto rounded-2xl border border-brand/10 bg-cream-deep/30 p-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === "client" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === "client"
                        ? "bg-brand text-white"
                        : "border border-brand/15 bg-white text-ink"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.body}</p>
                    <p className={`mt-1 text-[10px] uppercase tracking-wide ${m.from === "client" ? "text-white/75" : "text-ink/50"}`}>
                      {m.from === "client" ? "Vos" : "Representante JC"} · {formatMsgTime(m.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <form onSubmit={enviarMensaje} className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end">
              <label className="min-w-0 flex-1 text-sm">
                <span className="sr-only">Mensaje</span>
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Escribí tu mensaje…"
                  className="w-full resize-none rounded-xl border border-brand/15 bg-white px-3 py-2.5 text-ink outline-none ring-brand/0 transition focus:border-brand/40 focus:ring-4 focus:ring-brand/12"
                />
              </label>
              <button
                type="submit"
                disabled={loading || !draft.trim()}
                className="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90 disabled:opacity-50"
              >
                Enviar
              </button>
            </form>
          </div>
        )}
      </section>

      <p className="mt-10 text-center text-xs text-ink/50">
        Entorno demo: las conversaciones viven en la memoria del servidor hasta reiniciarlo. Las políticas reales de tu
        empresa pueden documentarse en{" "}
        <Link href="/privacidad" className="font-semibold text-brand underline-offset-2 hover:underline">
          privacidad
        </Link>
        .
      </p>
    </div>
  );
}
