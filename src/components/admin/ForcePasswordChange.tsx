'use client';

import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useAdminAuth } from './AdminAuthContext';
import { Button } from '@/components/ui/Button';

const meetsPolicy = (value: string) =>
  value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value);

export function ForcePasswordChange() {
  const { actor, changeInitialPassword, logout, refreshEmailVerification, resendVerificationEmail } = useAdminAuth();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const checkVerification = async () => {
    setBusy(true); setError(''); setNotice('');
    const result = await refreshEmailVerification();
    setBusy(false);
    if (!result.ok) setError(result.error ?? 'No se pudo comprobar el correo.');
  };

  const resend = async () => {
    setBusy(true); setError(''); setNotice('');
    const result = await resendVerificationEmail();
    setBusy(false);
    if (result.ok) setNotice('Enlace de verificación enviado. Revisa también la carpeta de spam.');
    else setError(result.error ?? 'No se pudo enviar el enlace.');
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!meetsPolicy(password)) {
      setError('Usa al menos 8 caracteres, mayúscula, minúscula, número y símbolo.');
      return;
    }
    if (password !== confirmation) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setBusy(true);
    const result = await changeInitialPassword(password);
    setBusy(false);
    if (!result.ok) setError(result.error ?? 'No se pudo cambiar la contraseña.');
  };

  const inputClass = 'mt-1 block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-tech)] focus:outline-none';
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <section aria-labelledby="password-change-title" className="glass-panel w-full max-w-md rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]"><LockKeyhole /></span>
          <div><p className="font-mono text-xs text-[var(--accent-tech)]">Seguridad de la cuenta</p><h1 id="password-change-title" className="text-xl font-semibold">Crea tu contraseña definitiva</h1></div>
        </div>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">Este primer acceso requiere confirmar el correo y reemplazar la contraseña temporal antes de entrar al panel.</p>
        {!actor?.emailVerified ? <div className="mt-5 space-y-4">
          <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-3 text-sm">Enviamos un enlace a <strong>{actor?.email}</strong>. Confirma el correo para continuar.</p>
          {notice && <p role="status" className="text-sm text-emerald-600">{notice}</p>}
          {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
          <Button type="button" onClick={() => void checkVerification()} disabled={busy} className="w-full">{busy ? 'Comprobando…' : 'Ya confirmé mi correo'}</Button>
          <button type="button" onClick={() => void resend()} disabled={busy} className="w-full text-sm underline">Reenviar enlace</button>
          <button type="button" onClick={logout} className="w-full text-sm text-[var(--text-secondary)] underline">Salir de esta cuenta</button>
        </div> : <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block text-sm font-medium">Nueva contraseña
            <span className="relative block"><input autoComplete="new-password" required type={visible ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} className={`${inputClass} pr-12`} />
              <button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </span>
          </label>
          <label className="block text-sm font-medium">Confirmar contraseña<input autoComplete="new-password" required type={visible ? 'text' : 'password'} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className={inputClass} /></label>
          <p className="text-xs text-[var(--text-muted)]">Mínimo 8 caracteres, mayúscula, minúscula, número y símbolo.</p>
          {error && <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2.5 text-sm text-red-600 dark:text-red-300">{error}</p>}
          <Button type="submit" disabled={busy} size="lg" className="w-full">{busy ? 'Actualizando…' : 'Guardar contraseña y entrar'}</Button>
          <button type="button" onClick={logout} className="w-full text-sm text-[var(--text-secondary)] underline">Salir de esta cuenta</button>
        </form>}
      </section>
    </div>
  );
}
