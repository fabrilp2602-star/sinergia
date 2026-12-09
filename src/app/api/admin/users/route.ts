import { NextResponse } from 'next/server';
import { getFirebaseAuth, getFirebaseFirestore } from '@/server/db/firebase-admin';
import { authorizeFirebaseRequest, TECH_ROLES_COLLECTION, TECH_USERS_COLLECTION } from '@/server/security/firebase-auth';
import type { Permission } from '@/types/platform';

const PERMISSIONS: Permission[] = [
  'crm.leads.read', 'crm.leads.update', 'clients.read', 'clients.manage',
  'projects.manage', 'quotes.create', 'payments.read', 'payments.verify',
  'payments.refund', 'content.publish', 'audit.read', 'settings.manage',
];
const BUILT_IN_ROLES = ['admin', 'ventas', 'operaciones', 'finanzas', 'editor', 'readonly'];

async function requireSuper(request: Request) {
  const result = await authorizeFirebaseRequest(request);
  if (!result.ok) return result;
  if (result.actor.role !== 'super') {
    return { ok: false as const, response: NextResponse.json({ error: 'Solo el usuario super puede administrar cuentas y roles.' }, { status: 403 }) };
  }
  return result;
}

export async function GET(request: Request) {
  const auth = await requireSuper(request);
  if (!auth.ok) return auth.response;
  const db = getFirebaseFirestore();
  const [users, roles] = await Promise.all([
    db.collection(TECH_USERS_COLLECTION).get(),
    db.collection(TECH_ROLES_COLLECTION).get(),
  ]);
  return NextResponse.json({
    ok: true,
    users: users.docs.map((doc) => {
      const profile = doc.data();
      return {
        id: doc.id,
        uid: profile.uid,
        email: profile.email,
        name: profile.name,
        role: profile.role,
        active: profile.active,
        forcePasswordChange: profile.forcePasswordChange,
      };
    }),
    roles: roles.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
    builtInRoles: BUILT_IN_ROLES,
    permissions: PERMISSIONS,
  });
}

export async function POST(request: Request) {
  const auth = await requireSuper(request);
  if (!auth.ok) return auth.response;
  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; }
  catch { return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 }); }

  if (body.action === 'create_role') {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const id = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const permissions = Array.isArray(body.permissions) ? body.permissions.filter((value): value is Permission => PERMISSIONS.includes(value as Permission)) : [];
    if (!id || id === 'super' || name.length > 50 || permissions.length === 0) {
      return NextResponse.json({ error: 'Indica un nombre y al menos un permiso válido.' }, { status: 400 });
    }
    if (BUILT_IN_ROLES.includes(id)) return NextResponse.json({ error: 'Ese identificador ya está reservado.' }, { status: 409 });
    const ref = getFirebaseFirestore().collection(TECH_ROLES_COLLECTION).doc(id);
    if ((await ref.get()).exists) return NextResponse.json({ error: 'Ya existe un rol con ese nombre.' }, { status: 409 });
    await ref.create({ name, permissions: [...new Set(permissions)], createdBy: auth.actor.uid, createdAt: new Date().toISOString() });
    return NextResponse.json({ ok: true, id });
  }

  if (body.action === 'create_user') {
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const cedula = typeof body.cedula === 'string' ? body.cedula.trim() : '';
    const role = typeof body.role === 'string' ? body.role : '';
    if (!/^\S+@\S+\.\S+$/.test(email) || name.length < 2 || cedula.length < 6 || !role || role === 'super') {
      return NextResponse.json({ error: 'Nombre, cédula/pasaporte de al menos 6 caracteres, correo y rol son obligatorios.' }, { status: 400 });
    }
    if (role === 'owner') return NextResponse.json({ error: 'El rol super es exclusivo de info@sinergia.ing.' }, { status: 400 });
    if (!BUILT_IN_ROLES.includes(role) && !(await getFirebaseFirestore().collection(TECH_ROLES_COLLECTION).doc(role).get()).exists) {
      return NextResponse.json({ error: 'Selecciona un rol existente.' }, { status: 400 });
    }
    let createdUid: string | null = null;
    try {
      const user = await getFirebaseAuth().createUser({ email, password: cedula, emailVerified: false, disabled: false });
      createdUid = user.uid;
      if (!user.passwordHash) throw new Error('Firebase no entregó los metadatos necesarios para forzar el primer cambio.');
      await getFirebaseFirestore().collection(TECH_USERS_COLLECTION).doc(user.uid).create({
        uid: user.uid, email, role, active: true, forcePasswordChange: true,
        initialPasswordHash: user.passwordHash,
        name, cedula, phone: '', organization: '', notes: '',
        createdBy: auth.actor.uid, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      });
      return NextResponse.json({ ok: true, uid: user.uid });
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code === 'auth/email-already-exists') return NextResponse.json({ error: 'Ese correo ya está registrado en Firebase Authentication.' }, { status: 409 });
      if (createdUid) await getFirebaseAuth().deleteUser(createdUid).catch(() => undefined);
      return NextResponse.json({ error: 'No se pudo crear la cuenta. Comprueba Firebase Auth y la configuración del servidor.' }, { status: 500 });
    }
  }
  return NextResponse.json({ error: 'Acción no soportada.' }, { status: 400 });
}
