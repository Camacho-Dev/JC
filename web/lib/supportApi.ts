import { jcApiUrl } from "@/lib/publicUrls";

export type SupportMessage = {
  id: string;
  threadId: string;
  from: "client" | "admin";
  body: string;
  createdAt: number;
};

export type CreateSupportThreadResult = {
  id: string;
  token: string;
  nombre: string;
  email: string;
};

export async function createSupportThread(body: {
  nombre: string;
  email: string;
  mensaje: string;
  userId?: string | null;
}): Promise<CreateSupportThreadResult> {
  const res = await fetch(`${jcApiUrl()}/api/support/threads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || "No se pudo iniciar el chat. ¿API demo en marcha?");
  }
  return res.json() as Promise<CreateSupportThreadResult>;
}

export async function fetchClientSupportMessages(
  threadId: string,
  token: string,
): Promise<{ thread: { id: string; nombre: string }; messages: SupportMessage[] }> {
  const q = new URLSearchParams({ token });
  const res = await fetch(`${jcApiUrl()}/api/support/client/threads/${encodeURIComponent(threadId)}/messages?${q}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("No se pudo cargar el chat.");
  return res.json() as Promise<{ thread: { id: string; nombre: string }; messages: SupportMessage[] }>;
}

export async function postClientSupportMessage(threadId: string, token: string, body: string): Promise<void> {
  const res = await fetch(`${jcApiUrl()}/api/support/client/threads/${encodeURIComponent(threadId)}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, body }),
  });
  if (!res.ok) throw new Error("No se pudo enviar el mensaje.");
}
