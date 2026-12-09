'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Eye, EyeOff, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { ForcePasswordChange } from '@/components/admin/ForcePasswordChange';
import { getClientFirebaseAuth } from '@/lib/firebase/client';
import { Button } from '@/components/ui/Button';

interface AuthSetupStatus {
  configReady?: boolean;
  adminSdkReady?: boolean;
}

export function LoginView() {
  const router = useRouter();
  const { isAuthenticated, forcePasswordChange, login } = useAdminAuth();

  const [status, setStatus] = useState<AuthSetupStatus | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [resetMessage, setResetMessage] = useState('');

  useEffect(() => {
    if (isAuthenticated && !forcePasswordChange) {
      router.replace('/admin');
      return;
    }
    let active = true;
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data: AuthSetupStatus & { ok?: boolean }) => {
        if (!active) return;
        setStatus({ configReady: data.configReady, adminSdkReady: data.adminSdkReady });
      })
      .catch(() => {
        if (!active) return;
        setError('No se pudo consultar el estado de autenticación del servidor.');
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated, forcePasswordChange, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? 'Credenciales inválidas.');
      return;
    }

    if (!result.forcePasswordChange) router.push('/admin');
  };

  const recoverPassword = async () => {
    setError(null);
    setResetMessage('');
    try {
      const auth = await getClientFirebaseAuth();
      await sendPasswordResetEmail(auth, email.trim());
      setResetMessage('Si el correo pertenece a una cuenta, recibirás el enlace de recuperación.');
    } catch (resetError) {
      const code = (resetError as { code?: string })?.code;
      setError(code === 'auth/user-not-found'
        ? 'No encontramos una cuenta con ese correo.'
        : 'No se pudo enviar el enlace. Verifica la configuración de Firebase e intenta de nuevo.');
    }
  };

  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-tech)] focus:outline-none';

  return (
    <section className="blueprint-grid flex min-h-[calc(100dvh-10rem)] items-center justify-center px-4 pt-28 pb-16">
      <div className="glass-panel w-full max-w-md rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-xs text-[var(--accent-tech)]">
              SinergIA Tech · Acceso Interno
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
              Iniciar sesión en Panel CRM/ERP
            </h1>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          Área privada de operación interna, CRM, proyectos, cotizaciones, verificación de pagos Banco del Pichincha y auditoría.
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
              Contraseña
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={1}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>


            {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-300"
            >
              {error}
            </p>
          )}

          {resetMessage && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">{resetMessage}</p>}

          <Button type="submit" size="lg" disabled={loading || !status?.configReady || !status?.adminSdkReady} className="w-full">
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>
              {loading
                ? 'Verificando...'
                : 'Entrar al panel interno'}
            </span>
          </Button>
          <button type="button" onClick={() => void recoverPassword()} disabled={!status?.configReady} className="w-full text-xs text-[var(--text-secondary)] underline disabled:opacity-50">Olvidé mi contraseña</button>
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
      {isAuthenticated && forcePasswordChange && <ForcePasswordChange />}
    </section>
  );
}
