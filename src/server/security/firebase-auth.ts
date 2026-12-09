import 'server-only';
import { NextResponse } from 'next/server';
import { getFirebaseAuth, getFirebaseFirestore } from '@/server/db/firebase-admin';
import type { Permission, RoleName } from '@/types/platform';
import { hasPermission } from './permissions';

export const TECH_USERS_COLLECTION = 'user_tech';
export const TECH_ROLES_COLLECTION = 'user_tech_roles';
export const SUPER_ADMIN_EMAIL = 'info@sinergia.ing';

export interface FirebaseActor {
  uid: string;
  email: string;
  role: RoleName;
  forcePasswordChange: boolean;
  emailVerified: boolean;
}

export async function resolveFirebaseActor(idToken: string): Promise<FirebaseActor | null> {
  try {
    const decoded = await getFirebaseAuth().verifyIdToken(idToken, true);
    const email = (decoded.email ?? '').toLowerCase();
    const profileRef = getFirebaseFirestore().collection(TECH_USERS_COLLECTION).doc(decoded.uid);
    const profileSnapshot = await profileRef.get();
    if (!profileSnapshot.exists) return null;

    const profile = profileSnapshot.data() ?? {};
    const role = String(profile.role ?? 'readonly') as RoleName;
    const active = profile.active !== false;
    if (!active || profile.email?.toLowerCase() !== email) return null;
    if (email === SUPER_ADMIN_EMAIL && role !== 'super') return null;
    if (role === 'super' && email !== SUPER_ADMIN_EMAIL) return null;

    let forcePasswordChange = profile.forcePasswordChange === true;
    const initialHash = profile.initialPasswordHash;
    if (forcePasswordChange && typeof initialHash === 'string') {
      const authUser = await getFirebaseAuth().getUser(decoded.uid);
      if (authUser.passwordHash && authUser.passwordHash !== initialHash) {
        await profileRef.update({
          forcePasswordChange: false,
          initialPasswordHash: null,
          passwordChangedAt: new Date().toISOString(),
        });
        forcePasswordChange = false;
      }
    }

    return {
      uid: decoded.uid,
      email,
      role,
      forcePasswordChange,
      emailVerified: decoded.email_verified === true,
    };
  } catch {
    return null;
  }
}

export async function authorizeFirebaseRequest(
  request: Request,
  requiredPermission?: Permission,
  allowPasswordChange = false
): Promise<{ ok: true; actor: FirebaseActor } | { ok: false; response: NextResponse }> {
  const authHeader = request.headers.get('authorization');
  const idToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const actor = idToken ? await resolveFirebaseActor(idToken) : null;
  if (!actor) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Inicia sesión para continuar.' }, { status: 401 }),
    };
  }
  if (actor.forcePasswordChange && !allowPasswordChange) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Debes cambiar tu contraseña para continuar.' }, { status: 403 }),
    };
  }
  if (requiredPermission && !(await actorHasPermission(actor, requiredPermission))) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'No tienes permisos para esta operación.' }, { status: 403 }),
    };
  }
  return { ok: true, actor };
}

async function actorHasPermission(actor: FirebaseActor, permission: Permission): Promise<boolean> {
  if (actor.role === 'super') return true;
  if (hasPermission(actor.role, permission)) return true;
  const snapshot = await getFirebaseFirestore()
    .collection(TECH_ROLES_COLLECTION)
    .doc(actor.role)
    .get();
  const permissions = snapshot.data()?.permissions;
  return Array.isArray(permissions) && permissions.includes(permission);
}

export async function clearPasswordChangeIfUpdated(uid: string): Promise<boolean> {
  const authUser = await getFirebaseAuth().getUser(uid);
  const profileRef = getFirebaseFirestore().collection(TECH_USERS_COLLECTION).doc(uid);
  const snapshot = await profileRef.get();
  if (!snapshot.exists) return false;
  const profile = snapshot.data() ?? {};
  const initialHash = profile.initialPasswordHash;
  if (typeof initialHash !== 'string' || !authUser.passwordHash || authUser.passwordHash === initialHash) return false;
  await profileRef.update({
    forcePasswordChange: false,
    passwordChangedAt: new Date().toISOString(),
    initialPasswordHash: null,
  });
  return true;
}
