export type WebUser = {
  id: string;
  nombre: string;
  email: string;
  edad?: number;
  clienteAsociado?: string | null;
  createdAt: number;
  lastSeen: number;
};

export const WEB_AUTH_KEY = "jc_web_user";

/** Tras login/registro no validar contra la API hasta pasado este margen (evita 404 transitorio y borrado de sesión). */
export const LOGIN_GRACE_UNTIL_KEY = "jc_login_grace_until";

function parseUser(raw: string | null): WebUser | null {
  if (!raw) return null;
  try {
    const u = JSON.parse(raw) as WebUser;
    if (u && typeof u.id === "string" && typeof u.email === "string") return u;
  } catch {
    /* */
  }
  return null;
}

/** Lee usuario persistido (sessionStorage y, si hace falta, localStorage en el mismo origen). */
export function readPersistedWebUser(): WebUser | null {
  if (typeof window === "undefined") return null;
  for (const store of [sessionStorage, localStorage]) {
    const u = parseUser(store.getItem(WEB_AUTH_KEY));
    if (u) return u;
  }
  return null;
}

export function writePersistedWebUser(u: WebUser): void {
  if (typeof window === "undefined") return;
  const s = JSON.stringify(u);
  try {
    sessionStorage.setItem(WEB_AUTH_KEY, s);
    localStorage.setItem(WEB_AUTH_KEY, s);
  } catch {
    try {
      sessionStorage.setItem(WEB_AUTH_KEY, s);
    } catch {
      /* */
    }
  }
}

export function clearPersistedWebUser(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(WEB_AUTH_KEY);
    localStorage.removeItem(WEB_AUTH_KEY);
  } catch {
    /* */
  }
}

export function setLoginGracePeriod(msFromNow = 12000): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(LOGIN_GRACE_UNTIL_KEY, String(Date.now() + msFromNow));
  } catch {
    /* */
  }
}

export function readLoginGraceUntil(): number {
  if (typeof window === "undefined") return 0;
  try {
    return Number(sessionStorage.getItem(LOGIN_GRACE_UNTIL_KEY) || "0");
  } catch {
    return 0;
  }
}

export function clearLoginGrace(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(LOGIN_GRACE_UNTIL_KEY);
  } catch {
    /* */
  }
}
