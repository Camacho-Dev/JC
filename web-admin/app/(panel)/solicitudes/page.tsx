"use client";

import { useEffect, useState } from "react";
import { fetchRequests, patchRequestStatus } from "@/lib/api";
import type { ClientRequest } from "@/lib/types";
import { publicSiteUrl } from "@/lib/urls";

function formatDate(ts: number) {
  return new Date(ts).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
}

export default function AdminSolicitudesPage() {
  const [rows, setRows] = useState<ClientRequest[]>([]);
  const [filter, setFilter] = useState<"todas" | "pendiente" | "aceptada" | "rechazada">("todas");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await fetchRequests();
        if (!cancelled) setRows(data);
      } catch {
        /* */
      }
    }
    load();
    const t = setInterval(load, 4000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, []);

  async function setStatus(id: string, status: "pendiente" | "aceptada" | "rechazada") {
    try {
      await patchRequestStatus(id, status);
      setRows(await fetchRequests());
    } catch {
      /* */
    }
  }

  const filtered = filter === "todas" ? rows : rows.filter((r) => r.status === filter);
  const pub = publicSiteUrl();

  return (
    <div className="space-y-6">
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
        Cotizaciones, contactos y formularios de servicio vía API demo. Usá los filtros para priorizar la bandeja.
      </p>

      <div className="flex flex-wrap gap-2">
          {(["todas", "pendiente", "aceptada", "rechazada"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide ${
                filter === f ? "bg-slate-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {f}
            </button>
          ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-admin-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Detalle</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => (
                <tr key={r.id} className="align-top hover:bg-slate-50/80">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{formatDate(r.createdAt)}</td>
                  <td className="px-4 py-3 capitalize text-slate-800">{r.type}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{r.nombre}</p>
                    <p className="text-xs text-slate-500">{r.email}</p>
                    {r.telefono && <p className="text-xs text-slate-500">{r.telefono}</p>}
                  </td>
                  <td className="max-w-xs px-4 py-3 text-xs text-slate-600">
                    <p className="line-clamp-3">{r.mensaje}</p>
                    {r.tipoProyecto && <p className="mt-1 text-slate-500">Proyecto: {r.tipoProyecto}</p>}
                    {r.presupuesto && <p className="text-slate-500">Presupuesto: {r.presupuesto}</p>}
                    {r.servicio && <p className="text-slate-500">Servicio: {r.servicio}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        r.status === "pendiente"
                          ? "bg-amber-100 text-amber-800"
                          : r.status === "aceptada"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="flex flex-col gap-1.5 sm:flex-row">
                      <button
                        type="button"
                        disabled={r.status === "aceptada"}
                        onClick={() => setStatus(r.id, "aceptada")}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Aceptar
                      </button>
                      <button
                        type="button"
                        disabled={r.status === "rechazada"}
                        onClick={() => setStatus(r.id, "rechazada")}
                        className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Rechazar
                      </button>
                      <button
                        type="button"
                        disabled={r.status === "pendiente"}
                        onClick={() => setStatus(r.id, "pendiente")}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Pendiente
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="p-8 text-center text-sm text-slate-500">No hay solicitudes con este filtro.</p>
        )}
      </div>

      <p className="text-center text-xs text-slate-500">
        Origen:{" "}
        <a href={`${pub}/cotizar`} className="font-semibold text-sky-600 hover:underline">
          cotizar
        </a>
        ,{" "}
        <a href={`${pub}/contacto`} className="font-semibold text-sky-600 hover:underline">
          contacto
        </a>{" "}
        (sitio público).
      </p>
    </div>
  );
}
