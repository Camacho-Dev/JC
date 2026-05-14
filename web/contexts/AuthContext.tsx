"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authLogin, fetchWebUser, registerUser } from "@/lib/clientAuthApi";
import {
  clearLoginGrace,
  clearPersistedWebUser,
  readLoginGraceUntil,
  readPersistedWebUser,
  setLoginGracePeriod,
  writePersistedWebUser,
  type WebUser,
} from "@/lib/webUser";

type AuthState = {
  /** `true` cuando ya se leyó almacenamiento en el cliente */
  ready: boolean;
  user: WebUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (body: { nombre: string; email: string; password: string; edad: number }) => Promise<void>;
  logout: () => void;
  setUser: (u: WebUser | null) => void;
};

const AuthContext = createContext<AuthState | null>(null);

function applyStoredUser(setUserState: (u: WebUser | null) => void) {
  try {
    setUserState(readPersistedWebUser());
  } catch {
    setUserState(null);
    clearPersistedWebUser();
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUserState] = useState<WebUser | null>(null);

  useLayoutEffect(() => {
    applyStoredUser(setUserState);
    setReady(true);
  }, []);

  useEffect(() => {
    setReady(true);
    applyStoredUser(setUserState);
    const raf = requestAnimationFrame(() => {
      setReady(true);
      applyStoredUser(setUserState);
    });
    const t0 = window.setTimeout(() => setReady(true), 0);
    const t1 = window.setTimeout(() => setReady(true), 50);
    const t2 = window.setTimeout(() => setReady(true), 250);
    const t3 = window.setTimeout(() => setReady(true), 2000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  /**
   * Valida sesión con la API. Respeta el margen post-login y lo programa si hace falta (antes se salía y no volvía a validar).
   * No borra sesión local ante 404: en la demo la API es en memoria y un reinicio no debe expulsarte del navegador.
   */
  useEffect(() => {
    let cancelled = false;
    let graceTimer: number | undefined;

    const apply = (result: Awaited<ReturnType<typeof fetchWebUser>>) => {
      if (cancelled) return;
      if (result === "offline" || result === "missing") return;
      setUserState(result);
      writePersistedWebUser(result);
      clearLoginGrace();
    };

    const validateOnce = async (userId: string) => {
      let result = await fetchWebUser(userId);
      if (cancelled) return;
      if (result === "missing") {
        await new Promise((r) => setTimeout(r, 500));
        if (cancelled) return;
        result = await fetchWebUser(userId);
      }
      if (cancelled) return;
      if (result === "missing") {
        await new Promise((r) => setTimeout(r, 1500));
        if (cancelled) return;
        result = await fetchWebUser(userId);
      }
      apply(result);
    };

    const kick = () => {
      if (cancelled) return;
      const initial = readPersistedWebUser();
      if (!initial) return;
      const until = readLoginGraceUntil();
      if (Date.now() < until) {
        graceTimer = window.setTimeout(kick, Math.max(80, until - Date.now() + 40));
        return;
      }
      void validateOnce(initial.id);
    };

    kick();
    return () => {
      cancelled = true;
      if (graceTimer !== undefined) window.clearTimeout(graceTimer);
    };
  }, []);

  const setUser = useCallback((u: WebUser | null) => {
    setUserState(u);
    if (typeof window === "undefined") return;
    if (u) writePersistedWebUser(u);
    else {
      clearPersistedWebUser();
      clearLoginGrace();
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const u = await authLogin(email, password);
      setLoginGracePeriod(12000);
      setUser(u);
    },
    [setUser],
  );

  const register = useCallback(
    async (body: { nombre: string; email: string; password: string; edad: number }) => {
      const u = await registerUser(body);
      setLoginGracePeriod(12000);
      setUser(u);
    },
    [setUser],
  );

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const value = useMemo(
    () => ({ ready, user, login, register, logout, setUser }),
    [ready, user, login, register, logout, setUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
