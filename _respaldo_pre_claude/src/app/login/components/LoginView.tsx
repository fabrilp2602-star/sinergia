'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { KeyRound, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { Button } from '@/components/ui/Button';

interface AuthSetupStatus {
  needsInitialSetup: boolean;
  envOverrideConfigured: boolean;
  defaultOwnerEmail: string;
}

export function LoginView() {
  const router = useRouter();
  const { isAuthenticated, login, setupInitialAdmin } = useAdminAuth();

  const [status, setStatus] = useState<AuthSetupStatus | null>(null);
  const [email, setEmail] = useState('PABLOFGARCIAF@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/admin');
      return;
    }
    let active = true;
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data: AuthSetupStatus & { ok?: boolean }) => {
        if (!active) return;
        setStatus({
          needsInitialSetup: Boolean(data.needsInitialSetup),
          envOverrideConfigured: Boolean(data.envOverrideConfigured),
          defaultOwnerEmail: data.defaultOwnerEmail || 'PABLOFGARCIAF@gmail.com',
        });
        if (data.defaultOwnerEmail) {
          setEmail(data.defaultOwnerEmail);
        }
      })
      .catch(() => {
        if (!active) return;
        setError('No se pudo consultar el estado de autenticación del servidor.');
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const isSetup = Boolean(status?.needsInitialSetup);
    if (isSetup && password.length < 10) {
      setError('Define una contraseña inicial de al menos 10 caracteres.');
      return;
    }
    if (isSetup && password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    const result = isSetup
      ? await setupInitialAdmin(email.trim(), password)
      : await login(email.trim(), password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? 'Credenciales inválidas.');
      return;
    }

    router.push('/admin');
  };

  const isSetup = Boolean(status?.needsInitialSetup);
  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-tech)] focus:outline-none';

  return (
    <section className="blueprint-grid flex min-h-[calc(100dvh-10rem)] items-center justify-center px-4 pt-28 pb-16">
      <div className="glass-panel w-full max-w-md rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]">
            {isSetup ? <KeyRound className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </span>
          <div>
            <p className="font-mono text-xs text-[var(--accent-tech)]">
              SinergIA Tech · Acceso Interno
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
              {isSetup ? 'Activar cuenta Owner inicial' : 'Iniciar sesión en Panel CRM/ERP'}
            </h1>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          {isSetup
            ? 'Primer acceso detectado. Crea la contraseña maestra para reclamar la cuenta Owner (almacenada con hash criptográfico scrypt en el servidor) o configura ADMIN_PASSCODE en Settings > Secrets.'
            : 'Área privada de operación interna, CRM, proyectos, cotizaciones, verificación de pagos Banco del Pichincha y auditoría.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-[var(--text-primary)]">
              Correo autorizado
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-[var(--text-primary)]">
              {isSetup ? 'Contraseña inicial (mínimo 10 caracteres)' : 'Contraseña'}
            </label>
            <input
              id="admin-password"
              type="password"
              required
              minLength={isSetup ? 10 : 1}
              autoComplete={isSetup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {isSetup && (
            <div>
              <label
                htmlFor="admin-password-confirm"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                Confirmar contraseña inicial
              </label>
              <input
                id="admin-password-confirm"
                type="password"
                required
                minLength={10}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-300"
            >
              {error}
            </p>
          )}

          <Button type="submit" size="lg" disabled={loading || !status} className="w-full">
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>
              {loading
                ? 'Verificando...'
                : isSetup
                ? 'Reclamar acceso Owner y entrar'
                : 'Entrar al panel interno'}
            </span>
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-energy)]" aria-hidden="true" />
            <span>Sesión Bearer en memoria · Sin localStorage</span>
          </span>
          <Link href="/" className="hover:text-[var(--text-primary)] underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
