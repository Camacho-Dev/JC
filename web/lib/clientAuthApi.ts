import { jcApiUrl } from "@/lib/publicUrls";
import type { WebUser } from "@/lib/webUser";

export async function authLogin(email: string, password: string): Promise<WebUser> {
  const em = email.trim();
  const pw = password.trim();
  let res: Response;
  try {
    res = await fetch(`${jcApiUrl()}/api/auth/portal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: em, password: pw }),
    });
  } catch {
    throw new Error(
      "No se pudo contactar el servidor demo. En otra terminal, en la carpeta del proyecto, ejecuta: npm run api (API en el puerto 3040).",
    );
  }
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
  const j = (await res.json()) as { user: WebUser };
  return j.user;
}

export async function registerUser(body: {
  nombre: string;
  email: string;
  password: string;
  edad: number;
}): Promise<WebUser> {
  let res: Response;
  try {
    res = await fetch(`${jcApiUrl()}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...body,
        nombre: body.nombre.trim(),
        email: body.email.trim(),
        password: body.password.trim(),
      }),
    });
  } catch {
    throw new Error(
      "No se pudo contactar el servidor demo. Arranca la API en el puerto 3040 (npm run api desde la raíz del proyecto).",
    );
  }
  if (!res.ok) {
    let msg = "No se pudo registrar.";
    try {
      const j = (await res.json()) as { error?: string };
      if (j.error) msg = j.error;
    } catch {
      /* */
    }
    throw new Error(msg);
  }
  const j = (await res.json()) as { ok: boolean; user: WebUser };
  return j.user;
}

export async function fetchWebUser(id: string): Promise<WebUser | "missing" | "offline"> {
  try {
    const res = await fetch(`${jcApiUrl()}/api/users/${encodeURIComponent(id)}`, { cache: "no-store" });
    if (res.status === 404) return "missing";
    if (!res.ok) return "offline";
    return (await res.json()) as WebUser;
  } catch {
    return "offline";
  }
}
