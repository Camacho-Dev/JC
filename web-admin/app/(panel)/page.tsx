"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DashboardKpiCards, RequestFlowChart } from "@/components/AdminDashboardViz";
import { IconExternal } from "@/components/AdminIcons";
import { fetchRequests, fetchStats } from "@/lib/api";
import type { ClientRequest } from "@/lib/types";
import { publicSiteUrl } from "@/lib/urls";

function formatDate(ts: number) {
  return new Date(ts).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalSolicitudes: 0,
    pendientes: 0,
    aceptadas: 0,
    rechazadas: 0,
    totalUsuarios: 0,
    usuariosOnline: 0,
    soportePendiente: 0,
    totalHilosSoporte: 0,
  });
  const [recent, setRecent] = useState<ClientRequest[]>([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [s, rows] = await Promise.all([fetchStats(), fetchRequests()]);
        if (!cancelled) {
          setStats(s);
          setRecent(rows.slice(0, 6));
        }
      } catch {
        /* */
      }
    }
    load();
    const t = setInterval(load, 5000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, []);

  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
        Datos en vivo vía API demo (<code className="rounded-md bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs">demo-server</code>
        ). Sitio público y portal en otros puertos.
      </p>

      <DashboardKpiCards stats={stats} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RequestFlowChart stats={stats} />
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-admin-card ring-1 ring-slate-900/[0.03]">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Accesos directos</h2>
          <p className="mt-1 text-xs text-slate-500">Atajos a módulos frecuentes</p>
          <ul className="mt-5 space-y-1">
            {[
              { href: "/solicitudes", label: "Gestionar solicitudes" },
              { href: "/representantes", label: "Chat con clientes (representantes)" },
              { href: "/proyectos", label: "Clasificación proyectos × cliente" },
              { href: "/contenido", label: "Medios del sitio público" },
              { href: "/usuarios", label: "Usuarios del portal" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-transparent px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-200 hover:bg-slate-50"
                >
                  <span>{item.label}</span>
                  <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-600" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={publicSiteUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50/60 hover:text-sky-900"
              >
                <span>Sitio público</span>
                <IconExternal className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-600" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-admin-card">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Últimas solicitudes</h2>
          <Link href="/solicitudes" className="text-sm font-semibold text-sky-600 hover:underline">
            Ver todas
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Fecha</th>
                <th className="px-5 py-3">Tipo</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                    Sin solicitudes aún. Envía desde el sitio público (cotizar / contacto).
                  </td>
                </tr>
              ) : (
                recent.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-3 text-slate-600">{formatDate(r.createdAt)}</td>
                    <td className="px-5 py-3 capitalize text-slate-800">{r.type}</td>
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-900">{r.nombre}</p>
                      <p className="text-xs text-slate-500">{r.email}</p>
                    </td>
                    <td className="px-5 py-3">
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
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
