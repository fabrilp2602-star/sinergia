'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { reload, sendEmailVerification, signInWithEmailAndPassword, signOut, updatePassword } from 'firebase/auth';
import type { RoleName } from '@/types/platform';
import { getClientFirebaseAuth } from '@/lib/firebase/client';

export interface AdminActor {
  uid: string;
  email: string;
  role: RoleName;
  emailVerified: boolean;
}

interface AuthResult { ok: boolean; error?: string; forcePasswordChange?: boolean; verificationSent?: boolean }
interface AdminAuthContextValue {
  token: string | null;
  actor: AdminActor | null;
  forcePasswordChange: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  changeInitialPassword: (password: string) => Promise<AuthResult>;
  resendVerificationEmail: () => Promise<AuthResult>;
  refreshEmailVerification: () => Promise<AuthResult>;
  logout: () => void;
  adminFetch: (input: string, init?: RequestInit) => Promise<Response>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [actor, setActor] = useState<AdminActor | null>(null);
  const [forcePasswordChange, setForcePasswordChange] = useState(false);

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      const auth = await getClientFirebaseAuth();
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const idToken = await credential.user.getIdToken(true);
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      const data = await response.json() as {
        ok?: boolean; actor?: AdminActor; forcePasswordChange?: boolean; error?: string;
      };
      if (!response.ok || !data.ok || !data.actor) {
        await signOut(auth);
        return { ok: false, error: data.error ?? 'Este usuario no tiene acceso al panel.' };
      }
      setToken(idToken);
      setActor(data.actor);
      const mustChange = data.forcePasswordChange === true || !data.actor.emailVerified;
      setForcePasswordChange(mustChange);
      let verificationSent = false;
      if (!data.actor.emailVerified) {
        try { await sendEmailVerification(credential.user); verificationSent = true; } catch { /* Se puede reenviar desde la pantalla. */ }
      }
      return { ok: true, forcePasswordChange: mustChange, verificationSent };
    } catch (error) {
      const code = (error as { code?: string })?.code;
      const message = code === 'auth/invalid-credential'
        ? 'Correo o contraseña incorrectos.'
        : error instanceof Error && error.message.includes('configuración pública')
          ? 'Falta completar la configuración pública de Firebase para este sitio.'
          : 'No se pudo iniciar sesión. Verifica tu conexión e intenta de nuevo.';
      return { ok: false, error: message };
    }
  }, []);

  const resendVerificationEmail = useCallback(async (): Promise<AuthResult> => {
    try {
      const auth = await getClientFirebaseAuth();
      if (!auth.currentUser) return { ok: false, error: 'Vuelve a iniciar sesión.' };
      await sendEmailVerification(auth.currentUser);
      return { ok: true };
    } catch {
      return { ok: false, error: 'No se pudo enviar el enlace. Revisa los dominios autorizados de Firebase.' };
    }
  }, []);

  const refreshEmailVerification = useCallback(async (): Promise<AuthResult> => {
    try {
      const auth = await getClientFirebaseAuth();
      if (!auth.currentUser) return { ok: false, error: 'Vuelve a iniciar sesión.' };
      await reload(auth.currentUser);
      if (!auth.currentUser.emailVerified) return { ok: false, error: 'Todavía no aparece confirmada. Abre el enlace del correo y vuelve a comprobar.' };
      const idToken = await auth.currentUser.getIdToken(true);
      const response = await fetch('/api/admin/auth', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken }),
      });
      const data = await response.json() as { ok?: boolean; actor?: AdminActor; forcePasswordChange?: boolean; error?: string };
      if (!response.ok || !data.ok || !data.actor) return { ok: false, error: data.error ?? 'No se pudo validar la cuenta.' };
      setToken(idToken); setActor(data.actor); setForcePasswordChange(data.forcePasswordChange === true);
      return { ok: true, forcePasswordChange: data.forcePasswordChange === true };
    } catch {
      return { ok: false, error: 'No se pudo comprobar la verificación del correo.' };
    }
  }, []);

  const changeInitialPassword = useCallback(async (password: string): Promise<AuthResult> => {
    try {
      const auth = await getClientFirebaseAuth();
      if (!auth.currentUser) return { ok: false, error: 'Vuelve a iniciar sesión.' };
      await updatePassword(auth.currentUser, password);
      const nextToken = await auth.currentUser.getIdToken(true);
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete_password_change', idToken: nextToken }),
      });
      const data = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) return { ok: false, error: data.error ?? 'No se pudo confirmar el cambio.' };
      setToken(nextToken);
      setForcePasswordChange(false);
      return { ok: true };
    } catch {
      return { ok: false, error: 'No se pudo actualizar la contraseña. Inicia sesión de nuevo si expiró.' };
    }
  }, []);

  const logout = useCallback(() => {
    void getClientFirebaseAuth().then(signOut).catch(() => undefined);
    setToken(null);
    setActor(null);
    setForcePasswordChange(false);
  }, []);

  const adminFetch = useCallback(async (input: string, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    const auth = await getClientFirebaseAuth();
    const currentToken = auth.currentUser ? await auth.currentUser.getIdToken() : token;
    if (currentToken) headers.set('Authorization', `Bearer ${currentToken}`);
    if (init?.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    const response = await fetch(input, { ...init, headers });
    if (response.status === 401) {
      setToken(null);
      setActor(null);
      setForcePasswordChange(false);
    }
    return response;
  }, [token]);

  const value = useMemo(() => ({
    token, actor, forcePasswordChange, isAuthenticated: Boolean(token && actor),
    login, changeInitialPassword, resendVerificationEmail, refreshEmailVerification, logout, adminFetch,
  }), [token, actor, forcePasswordChange, login, changeInitialPassword, resendVerificationEmail, refreshEmailVerification, logout, adminFetch]);

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error('useAdminAuth debe usarse dentro de AdminAuthProvider');
  return context;
}
