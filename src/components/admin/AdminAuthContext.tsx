'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { RoleName } from '@/types/platform';

export interface AdminActor {
  email: string;
  role: RoleName;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AdminAuthContextValue {
  token: string | null;
  actor: AdminActor | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  setupInitialAdmin: (email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
  adminFetch: (input: string, init?: RequestInit) => Promise<Response>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

/**
 * Mantiene el token Bearer de sesion administrativa exclusivamente en memoria
 * de React (nunca en localStorage ni sessionStorage) para evitar exfiltracion XSS.
 */
export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [actor, setActor] = useState<AdminActor | null>(null);

  const runAuthAction = useCallback(
    async (action: 'login' | 'setup', email: string, password: string): Promise<AuthResult> => {
      try {
        const res = await fetch('/api/admin/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action, email, password }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          token?: string;
          actor?: AdminActor;
          error?: string;
        };
        if (!res.ok || !data.ok || !data.token || !data.actor) {
          return { ok: false, error: data.error ?? 'No se pudo iniciar sesión.' };
        }
        setToken(data.token);
        setActor(data.actor);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Error de red al conectar con el servidor de autenticación.' };
      }
    },
    []
  );

  const login = useCallback(
    (email: string, password: string) => runAuthAction('login', email, password),
    [runAuthAction]
  );

  const setupInitialAdmin = useCallback(
    (email: string, password: string) => runAuthAction('setup', email, password),
    [runAuthAction]
  );

  const logout = useCallback(() => {
    setToken(null);
    setActor(null);
  }, []);

  const adminFetch = useCallback(
    async (input: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      if (init?.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      const res = await fetch(input, { ...init, headers });
      if (res.status === 401) {
        setToken(null);
        setActor(null);
      }
      return res;
    },
    [token]
  );

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      token,
      actor,
      isAuthenticated: Boolean(token && actor),
      login,
      setupInitialAdmin,
      logout,
      adminFetch,
    }),
    [token, actor, login, setupInitialAdmin, logout, adminFetch]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth debe usarse dentro de AdminAuthProvider');
  }
  return ctx;
}
