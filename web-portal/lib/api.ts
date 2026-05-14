import type { ClientRequest, PortalUserPublic } from "@/lib/types";

const base = () => process.env.NEXT_PUBLIC_JC_API_URL || "http://127.0.0.1:3040";

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const t = await res.text();
    throw new Error(t || res.statusText);
  }
  return res.json() as Promise<T>;
}

export async function fetchRequests(): Promise<ClientRequest[]> {
  const res = await fetch(`${base()}/api/requests`, { cache: "no-store" });
  return parseJson(res);
}

export async function fetchUsers(): Promise<PortalUserPublic[]> {
  const res = await fetch(`${base()}/api/users`, { cache: "no-store" });
  return parseJson(res);
}

export async function authPortal(email: string, password: string): Promise<PortalUserPublic> {
  const res = await fetch(`${base()}/api/auth/portal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    let msg = "Credenciales inválidas.";
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) msg = j.error;
    } catch {
      /* */
    }
    throw new Error(msg);
  }
  const j = (await res.json()) as { user: PortalUserPublic };
  return j.user;
}

export async function patchUserSeen(userId: string): Promise<void> {
  const res = await fetch(`${base()}/api/users/${encodeURIComponent(userId)}/seen`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("seen");
}

export async function createUser(body: {
  nombre: string;
  email: string;
  password: string;
  edad: number;
}): Promise<{ ok: true; user: PortalUserPublic } | { ok: false; error: string }> {
  const res = await fetch(`${base()}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 409) {
    const j = (await res.json()) as { error?: string };
    return { ok: false, error: j.error || "El correo ya está registrado." };
  }
  if (res.status === 400) {
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) return { ok: false, error: j.error };
    } catch {
      /* */
    }
  }
  if (!res.ok) {
    return { ok: false, error: "No se pudo crear la cuenta." };
  }
  const j = (await res.json()) as { ok: boolean; user: PortalUserPublic };
  return { ok: true, user: j.user };
}
