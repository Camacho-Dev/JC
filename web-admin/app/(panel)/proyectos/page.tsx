"use client";

import { useEffect, useState } from "react";
import { fetchProjectClients, patchProjectClient } from "@/lib/api";
import type { ProjectClientRow } from "@/lib/types";

const labels: Record<string, string> = {
  "torre-mirador": "Torre Mirador",
  "casa-punta-cana": "Casa Punta Cana",
  "duplex-naco": "Dúplex Naco",
  "oficinas-financiero-remodelacion": "Piso corporativo financiero",
};

export default function AdminProyectosClasificacionPage() {
  const [rows, setRows] = useState<ProjectClientRow[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  async function load() {
    try {
      const r = await fetchProjectClients();
      setRows(r);
      const d: Record<string, string> = {};
      for (const x of r) d[x.slug] = x.client;
      setDrafts(d);
    } catch {
      setMsg("No se pudo cargar. ¿API demo (3040)?");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function save(slug: string) {
    setMsg("");
    try {
      const next = await patchProjectClient(slug, drafts[slug] ?? "");
      setRows(next);
      setMsg("Clasificación actualizada. Los clientes verán la etiqueta en el sitio (3000).");
    } catch {
      setMsg("Error al guardar.");
    }
  }

  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
        Etiqueta de cliente por obra: se muestra en la galería del sitio y sirve para filtrar cuentas con “cliente asociado”.
      </p>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-admin-card">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Obras</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Proyecto</th>
                <th className="px-5 py-3">Slug</th>
                <th className="px-5 py-3">Cliente (clasificación)</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.slug} className="hover:bg-slate-50/80">
                  <td className="px-5 py-3 font-medium text-slate-900">{labels[r.slug] ?? r.slug}</td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{r.slug}</td>
                  <td className="px-5 py-3">
                    <input
                      value={drafts[r.slug] ?? r.client}
                      onChange={(e) => setDrafts((d) => ({ ...d, [r.slug]: e.target.value }))}
                      className="w-full min-w-[12rem] rounded-lg border border-slate-200 px-3 py-2 text-sm"
                    />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => void save(r.slug)}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Guardar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="p-6 text-center text-sm text-slate-500">Sin datos.</p>}
        </div>
      </div>
      {msg && <p className="text-sm text-slate-600">{msg}</p>}
    </div>
  );
}
