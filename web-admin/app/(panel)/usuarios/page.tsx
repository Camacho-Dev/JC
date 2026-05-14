"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createUser, fetchUsers, isUserOnline, patchUserCliente } from "@/lib/api";
import type { PortalUserPublic } from "@/lib/types";

function formatDate(ts: number) {
  return new Date(ts).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
}

const clienteOpciones = ["", "Grupo Financiero Beta", "Inversiones Horizonte SRL", "Particular", "Familia R."];

export default function AdminUsuariosPage() {
  const [users, setUsers] = useState<PortalUserPublic[]>([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [edad, setEdad] = useState("25");
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await fetchUsers();
        if (!cancelled) setUsers(data);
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

  async function create(e: FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await createUser({ nombre, email, password, edad: Number(edad) });
    if (!res.ok) {
      setMsg(res.error);
      return;
    }
    setNombre("");
    setEmail("");
    setPassword("");
    setEdad("25");
    setMsg("Usuario creado. Puede ingresar en el portal (puerto 3020).");
    setUsers(await fetchUsers());
  }

  async function saveCliente(id: string, value: string) {
    setSaving(id);
    try {
      const v = value.trim() || null;
      await patchUserCliente(id, v);
      setUsers(await fetchUsers());
    } catch {
      setMsg("No se pudo actualizar el cliente asociado.");
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
        Cuentas compartidas vía API demo. El punto verde indica actividad en los últimos 3 minutos.
      </p>

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={create} className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-admin-card lg:col-span-1">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Crear usuario</h2>
          <div className="mt-4 space-y-3">
            <input
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Nombre completo"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Correo"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              required
              type="number"
              min={18}
              max={120}
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
              placeholder="Edad (18+)"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña temporal"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Guardar usuario
            </button>
            {msg && <p className="text-xs text-sky-700">{msg}</p>}
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-slate-400">
            Demo: contraseñas en texto plano en el servidor de prueba. En producción: hash + base de datos.
          </p>
        </form>

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-admin-card lg:col-span-2">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Listado</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Estado</th>
                  <th className="px-5 py-3">Usuario</th>
                  <th className="px-5 py-3">Correo</th>
                  <th className="px-5 py-3">Cliente obra</th>
                  <th className="px-5 py-3">Edad</th>
                  <th className="px-5 py-3">Registro</th>
                  <th className="px-5 py-3">Última actividad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => {
                  const opts = [...clienteOpciones];
                  const ca = u.clienteAsociado?.trim();
                  if (ca && !opts.includes(ca)) opts.push(ca);
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${isUserOnline(u) ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" : "bg-slate-300"}`}
                          title={isUserOnline(u) ? "En línea" : "Fuera de línea"}
                        />
                        <span className="text-xs font-medium text-slate-600">{isUserOnline(u) ? "En línea" : "Fuera"}</span>
                      </span>
                    </td>
                    <td className="px-5 py-3 font-medium text-slate-900">{u.nombre}</td>
                    <td className="px-5 py-3 text-slate-600">{u.email}</td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          defaultValue={u.clienteAsociado ?? ""}
                          key={`${u.id}-${u.clienteAsociado ?? ""}`}
                          className="max-w-[11rem] rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
                          onChange={(e) => void saveCliente(u.id, e.target.value)}
                          disabled={saving === u.id}
                        >
                          {opts.map((opt) => (
                            <option key={opt || "none"} value={opt}>
                              {opt || "(sin filtro — ve todos)"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{u.edad != null ? `${u.edad} años` : "—"}</td>
                    <td className="px-5 py-3 text-xs text-slate-500">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-3 text-xs text-slate-500">{formatDate(u.lastSeen)}</td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
            {users.length === 0 && <p className="p-6 text-center text-sm text-slate-500">Sin usuarios.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
