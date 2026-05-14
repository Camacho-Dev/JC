import type {
  ClientRequest,
  PortalUserPublic,
  ProjectClientRow,
  RequestStatus,
  SiteContent,
  Stats,
  SupportMessage,
  SupportThreadListItem,
} from "@/lib/types";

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

export async function patchRequestStatus(id: string, status: RequestStatus): Promise<ClientRequest> {
  const res = await fetch(`${base()}/api/requests/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return parseJson(res);
}

export async function fetchStats(): Promise<Stats> {
  const res = await fetch(`${base()}/api/stats`, { cache: "no-store" });
  return parseJson(res);
}

export async function fetchSite(): Promise<SiteContent> {
  const res = await fetch(`${base()}/api/site`, { cache: "no-store" });
  return parseJson(res);
}

export async function patchSite(body: Partial<Pick<SiteContent, "heroImages" | "nosotrosCover">>): Promise<SiteContent> {
  const res = await fetch(`${base()}/api/site`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseJson(res);
}

export async function fetchUsers(): Promise<PortalUserPublic[]> {
  const res = await fetch(`${base()}/api/users`, { cache: "no-store" });
  return parseJson(res);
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
    return { ok: false, error: "No se pudo crear el usuario." };
  }
  const j = (await res.json()) as { ok: boolean; user: PortalUserPublic };
  return { ok: true, user: j.user };
}

export function isUserOnline(u: PortalUserPublic): boolean {
  return Date.now() - u.lastSeen < 3 * 60 * 1000;
}

export async function patchUserCliente(id: string, clienteAsociado: string | null): Promise<PortalUserPublic> {
  const res = await fetch(`${base()}/api/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clienteAsociado }),
  });
  return parseJson(res);
}

export async function fetchProjectClients(): Promise<ProjectClientRow[]> {
  const res = await fetch(`${base()}/api/project-clients`, { cache: "no-store" });
  return parseJson(res);
}

export async function patchProjectClient(slug: string, client: string): Promise<ProjectClientRow[]> {
  const res = await fetch(`${base()}/api/project-clients/${encodeURIComponent(slug)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client }),
  });
  return parseJson(res);
}

export async function fetchSupportThreads(): Promise<SupportThreadListItem[]> {
  const res = await fetch(`${base()}/api/support/admin/threads`, { cache: "no-store" });
  return parseJson(res);
}

export async function fetchSupportThreadMessages(threadId: string): Promise<{
  thread: { id: string; nombre: string; email: string; userId: string | null; unreadByAdmin: boolean };
  messages: SupportMessage[];
}> {
  const res = await fetch(`${base()}/api/support/admin/threads/${encodeURIComponent(threadId)}/messages`, {
    cache: "no-store",
  });
  return parseJson(res);
}

export async function postSupportAdminMessage(threadId: string, body: string): Promise<SupportMessage> {
  const res = await fetch(`${base()}/api/support/admin/threads/${encodeURIComponent(threadId)}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ body }),
  });
  return parseJson(res);
}

export async function patchSupportThreadReadAdmin(threadId: string): Promise<void> {
  const res = await fetch(`${base()}/api/support/admin/threads/${encodeURIComponent(threadId)}/read`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  if (!res.ok) throw new Error(await res.text());
}
