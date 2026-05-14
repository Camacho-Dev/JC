"use client";

import { useEffect, useState } from "react";
import { fetchRequests, fetchUsers } from "@/lib/api";
import type { ClientRequest } from "@/lib/types";
import { adminSiteUrl, publicSiteUrl } from "@/lib/urls";

export default function PortalHomePage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [mine, setMine] = useState<ClientRequest[]>([]);

  useEffect(() => {
    const id = sessionStorage.getItem("jc_portal_session");
    if (!id) return;
    let cancelled = false;
    async function load() {
      try {
        const users = await fetchUsers();
        const u = users.find((x) => x.id === id);
        if (!cancelled) setUserEmail(u?.email ?? null);
        const requests = await fetchRequests();
        const list = requests.filter((r) => (u ? r.email.toLowerCase() === u.email.toLowerCase() : false));
        if (!cancelled) setMine(list);
      } catch {
        /* */
      }
    }
    load();
    const t = setInterval(load, 6000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-ink">Tu espacio</h1>
      <p className="text-ink/70">
        Hola{userEmail ? ` (${userEmail})` : ""}. Aquí ves las solicitudes registradas en la API con tu correo.
      </p>
      <div className="rounded-2xl border border-brand/10 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-ink">Mis solicitudes</h2>
        {mine.length === 0 ? (
          <p className="mt-4 text-sm text-ink/60">
            Aún no hay envíos con tu correo.{" "}
            <a href={`${publicSiteUrl()}/cotizar`} className="font-semibold text-brand hover:underline">
              Pedir cotización
            </a>
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-brand/10">
            {mine.map((r) => (
              <li key={r.id} className="py-3 text-sm">
                <span className="font-medium capitalize text-ink">{r.type}</span>
                <span className="mx-2 text-ink/40">·</span>
                <span
                  className={
                    r.status === "pendiente"
                      ? "text-amber-700"
                      : r.status === "aceptada"
                        ? "text-emerald-700"
                        : "text-rose-700"
                  }
                >
                  {r.status}
                </span>
                <p className="mt-1 text-ink/60">{r.mensaje.slice(0, 120)}…</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="text-xs text-ink/50">
        El equipo revisa las solicitudes en el{" "}
        <a href={`${adminSiteUrl()}/login`} className="font-semibold text-brand hover:underline">
          panel administrativo
        </a>{" "}
        (puerto 3010 · solo personal autorizado).
      </p>
    </div>
  );
}
