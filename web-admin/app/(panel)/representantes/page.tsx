"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  fetchSupportThreadMessages,
  fetchSupportThreads,
  patchSupportThreadReadAdmin,
  postSupportAdminMessage,
} from "@/lib/api";
import type { SupportMessage, SupportThreadListItem } from "@/lib/types";

function formatShort(ts: number) {
  return new Date(ts).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
}

export default function RepresentantesPage() {
  const [threads, setThreads] = useState<SupportThreadListItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [threadMeta, setThreadMeta] = useState<{
    nombre: string;
    email: string;
    userId: string | null;
    unreadByAdmin: boolean;
  } | null>(null);
  const [draft, setDraft] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadThreads = useCallback(async () => {
    try {
      const rows = await fetchSupportThreads();
      setThreads(rows);
      setErr(null);
    } catch {
      setErr("No se pudo cargar la bandeja. Verificá que la API demo (puerto 3040) esté en marcha.");
    }
  }, []);

  useEffect(() => {
    loadThreads();
    const t = setInterval(loadThreads, 2800);
    return () => clearInterval(t);
  }, [loadThreads]);

  const openThread = useCallback(async (id: string) => {
    setSelectedId(id);
    setErr(null);
    try {
      const data = await fetchSupportThreadMessages(id);
      setMessages(data.messages);
      setThreadMeta({
        nombre: data.thread.nombre,
        email: data.thread.email,
        userId: data.thread.userId,
        unreadByAdmin: data.thread.unreadByAdmin,
      });
      await patchSupportThreadReadAdmin(id);
      loadThreads();
    } catch {
      setErr("No se pudo abrir el hilo.");
    }
  }, [loadThreads]);

  useEffect(() => {
    if (!selectedId) return;
    const id = selectedId;
    let cancelled = false;
    async function poll() {
      try {
        const data = await fetchSupportThreadMessages(id);
        if (!cancelled) {
          setMessages(data.messages);
          setThreadMeta({
            nombre: data.thread.nombre,
            email: data.thread.email,
            userId: data.thread.userId,
            unreadByAdmin: data.thread.unreadByAdmin,
          });
        }
      } catch {
        /* */
      }
    }
    poll();
    const t = setInterval(poll, 2600);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, [selectedId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, selectedId]);

  async function sendReply() {
    if (!selectedId || !draft.trim()) return;
    setSending(true);
    setErr(null);
    try {
      const row = await postSupportAdminMessage(selectedId, draft.trim());
      setDraft("");
      setMessages((prev) => [...prev, row]);
      loadThreads();
    } catch {
      setErr("No se pudo enviar la respuesta.");
    } finally {
      setSending(false);
    }
  }

  const selected = useMemo(() => threads.find((t) => t.id === selectedId), [threads, selectedId]);

  return (
    <div className="space-y-4">
      <div className="max-w-3xl text-sm leading-relaxed text-slate-600">
        <p>
          Los clientes inician conversación desde <strong className="text-slate-800">Atención al cliente</strong> en el
          sitio público. Cada mensaje nuevo aparece como pendiente en el resumen lateral y podés responder desde aquí
          (entorno demo en memoria).
        </p>
      </div>

      {err ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{err}</p>
      ) : null}

      <div className="grid min-h-[420px] gap-4 lg:grid-cols-[minmax(0,320px)_1fr]">
        <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-admin-card">
          <div className="border-b border-slate-200/90 px-4 py-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Clientes en espera</h2>
            <p className="mt-1 text-[11px] text-slate-500">Ordenados por última actividad</p>
          </div>
          <ul className="max-h-[min(60vh,520px)] flex-1 overflow-y-auto p-2">
            {threads.length === 0 ? (
              <li className="px-3 py-8 text-center text-sm text-slate-500">Aún no hay conversaciones.</li>
            ) : (
              threads.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => void openThread(t.id)}
                    className={`mb-1 flex w-full flex-col rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                      selectedId === t.id
                        ? "border-sky-300 bg-sky-50/90 text-slate-900"
                        : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate font-semibold text-slate-900">{t.nombre}</span>
                      {t.unreadByAdmin ? (
                        <span className="shrink-0 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                          Nuevo
                        </span>
                      ) : null}
                    </span>
                    <span className="truncate text-xs text-slate-500">{t.email}</span>
                    {t.userId ? (
                      <span className="mt-1 inline-flex w-fit rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                        Cuenta portal
                      </span>
                    ) : (
                      <span className="mt-1 inline-flex w-fit rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        Visitante
                      </span>
                    )}
                    {t.lastPreview ? (
                      <span className="mt-1 line-clamp-2 text-xs text-slate-500">{t.lastPreview}</span>
                    ) : null}
                    <span className="mt-1 text-[10px] text-slate-400">{formatShort(t.updatedAt)}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="flex min-h-[420px] flex-col rounded-2xl border border-slate-200/90 bg-white shadow-admin-card">
          {!selectedId || !threadMeta ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center text-slate-500">
              <p className="text-sm font-medium text-slate-700">Seleccioná un cliente</p>
              <p className="max-w-sm text-xs leading-relaxed">
                Al abrir un hilo se marca como visto y podés escribir como representante. Los mensajes del cliente se
                actualizan automáticamente.
              </p>
            </div>
          ) : (
            <>
              <div className="border-b border-slate-200/90 px-4 py-3 sm:px-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Conversación activa</p>
                <p className="mt-1 font-display text-lg text-slate-900">{threadMeta.nombre}</p>
                <p className="text-sm text-slate-600">{threadMeta.email}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                  {threadMeta.userId ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-900">
                      Identificado en portal · {threadMeta.userId.slice(0, 8)}…
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                      Sin sesión de portal (solo correo)
                    </span>
                  )}
                  {selected?.lastFrom === "client" && threadMeta.unreadByAdmin ? (
                    <span className="rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-900">
                      Cliente escribió · pendiente
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-1 flex-col overflow-hidden">
                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex ${m.from === "admin" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[92%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[80%] ${
                          m.from === "admin"
                            ? "bg-slate-900 text-white"
                            : "border border-slate-200 bg-slate-50 text-slate-800"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{m.body}</p>
                        <p
                          className={`mt-1 text-[10px] uppercase tracking-wide ${
                            m.from === "admin" ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {m.from === "admin" ? "Representante" : "Cliente"} · {formatShort(m.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>

                <div className="border-t border-slate-200/90 p-3 sm:p-4">
                  <label className="sr-only" htmlFor="rep-reply">
                    Respuesta
                  </label>
                  <textarea
                    id="rep-reply"
                    rows={3}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Escribí la respuesta del representante…"
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-sky-500/0 transition focus:border-sky-300 focus:bg-white focus:ring-4 focus:ring-sky-500/15"
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      disabled={sending || !draft.trim()}
                      onClick={() => void sendReply()}
                      className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {sending ? "Enviando…" : "Enviar respuesta"}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
