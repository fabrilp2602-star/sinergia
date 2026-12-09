'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { Button } from '@/components/ui/Button';
import type { Permission } from '@/types/platform';

interface UserRow { id: string; email: string; role: string; active: boolean; forcePasswordChange: boolean; name?: string }
interface RoleRow { id: string; name: string; permissions: Permission[] }
interface UserData { users: UserRow[]; roles: RoleRow[]; builtInRoles: string[]; permissions: Permission[] }

export function UsersRolesManager() {
  const { adminFetch, actor } = useAdminAuth();
  const [data, setData] = useState<UserData | null>(null);
  const [name, setName] = useState('');
  const [cedula, setCedula] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('readonly');
  const [roleName, setRoleName] = useState('');
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const response = await adminFetch('/api/admin/users');
    const json = await response.json() as UserData & { error?: string };
    if (!response.ok) { setError(json.error ?? 'No se pudieron cargar usuarios.'); return; }
    setData(json); setError('');
  }, [adminFetch]);
  useEffect(() => { void load(); }, [load]);

  const submit = async (event: FormEvent<HTMLFormElement>, action: 'create_user' | 'create_role') => {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    const payload = action === 'create_user'
      ? { action, name, cedula, email, role }
      : { action, name: roleName, permissions };
    const response = await adminFetch('/api/admin/users', { method: 'POST', body: JSON.stringify(payload) });
    const json = await response.json() as { ok?: boolean; error?: string };
    setBusy(false);
    if (!response.ok || !json.ok) { setError(json.error ?? 'No se pudo guardar.'); return; }
    setMessage(action === 'create_user' ? 'Usuario creado. En su primer acceso se pedirá confirmar el correo y cambiar la contraseña.' : 'Rol creado y disponible para asignarlo a usuarios.');
    setName(''); setCedula(''); setEmail(''); setRoleName(''); setPermissions([]);
    await load();
  };

  if (actor?.role !== 'super') return <section className="rounded-xl border border-red-500/30 p-6">Esta sección solo está disponible para el usuario super.</section>;
  const inputClass = 'mt-1 block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm';
  return <div className="mx-auto max-w-5xl space-y-6">
    <header><p className="font-mono text-xs text-[var(--accent-tech)]">Control de acceso · user_tech</p><h2 className="mt-1 text-2xl font-semibold">Usuarios y roles</h2><p className="mt-2 text-sm text-[var(--text-secondary)]">Las cuentas se autentican con Firebase. Los perfiles y roles de SinergIA Tech se guardan por separado en Firestore.</p></header>
    {error && <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">{error}</p>}
    {message && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700">{message}</p>}
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={(event) => void submit(event, 'create_user')} className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h3 className="text-lg font-semibold">Crear usuario</h3>
        <label className="block text-sm">Nombre completo<input className={inputClass} required minLength={2} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
        <label className="block text-sm">Cédula<input className={inputClass} required minLength={6} value={cedula} onChange={(e) => setCedula(e.target.value)} inputMode="numeric" autoComplete="off" /></label>
        <label className="block text-sm">Correo<input className={inputClass} required type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="block text-sm">Rol<select className={inputClass} value={role} onChange={(e) => setRole(e.target.value)}>{(data?.builtInRoles ?? ['readonly']).map((item) => <option key={item} value={item}>{item}</option>)}{data?.roles.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <p className="text-xs text-[var(--text-muted)]">La cédula será la contraseña temporal. El primer acceso solicita verificar el correo y cambiar la contraseña. El rol super es exclusivo de la cuenta principal.</p>
        <Button type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Crear usuario'}</Button>
      </form>
      <form onSubmit={(event) => void submit(event, 'create_role')} className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h3 className="text-lg font-semibold">Crear rol</h3>
        <label className="block text-sm">Nombre<input className={inputClass} required maxLength={50} value={roleName} onChange={(e) => setRoleName(e.target.value)} placeholder="Ej. Coordinación" /></label>
        <fieldset className="grid gap-2 sm:grid-cols-2"><legend className="mb-2 text-sm">Permisos</legend>{(data?.permissions ?? []).map((permission) => <label key={permission} className="flex items-center gap-2 text-xs"><input type="checkbox" checked={permissions.includes(permission)} onChange={(e) => setPermissions((current) => e.target.checked ? [...current, permission] : current.filter((item) => item !== permission))} />{permission}</label>)}</fieldset>
        <Button type="submit" disabled={busy || permissions.length === 0}>{busy ? 'Guardando…' : 'Guardar rol'}</Button>
      </form>
    </div>
    <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <h3 className="text-lg font-semibold">Cuentas activas</h3>
      <div className="mt-4 divide-y divide-[var(--border-subtle)]">{data?.users.map((user) => <div key={user.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"><span>{user.email}</span><span className="rounded-full border border-[var(--border-subtle)] px-2 py-1 font-mono text-xs">{user.role}</span><span className="text-xs text-[var(--text-muted)]">{user.forcePasswordChange ? 'Debe cambiar contraseña' : 'Acceso configurado'}</span></div>)}{data?.users.length === 0 && <p className="py-4 text-sm text-[var(--text-muted)]">No hay perfiles registrados todavía.</p>}</div>
    </section>
  </div>;
}
