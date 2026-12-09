import { NextResponse } from 'next/server';
import { getFirebaseAuth, getFirebaseFirestore } from '@/server/db/firebase-admin';
import {
  clearPasswordChangeIfUpdated,
  resolveFirebaseActor,
  TECH_USERS_COLLECTION,
} from '@/server/security/firebase-auth';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';

export async function POST(request: Request) {
  const limit = checkRateLimit('admin_auth', getClientIp(request), 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Demasiados intentos de acceso. Espera unos minutos.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: { action?: string; idToken?: string };
  try {
    body = (await request.json()) as { action?: string; idToken?: string };
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }
  const idToken = typeof body.idToken === 'string' ? body.idToken : '';
  if (!idToken) return NextResponse.json({ error: 'Sesión inválida.' }, { status: 401 });

  if (body.action === 'complete_password_change') {
    try {
      const decoded = await getFirebaseAuth().verifyIdToken(idToken, true);
      if (decoded.email_verified !== true) {
        return NextResponse.json({ error: 'Primero confirma el correo de la cuenta.' }, { status: 403 });
      }
      const changed = await clearPasswordChangeIfUpdated(decoded.uid);
      if (!changed) {
        return NextResponse.json({ error: 'Firebase aún no confirma el cambio de contraseña.' }, { status: 409 });
      }
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ error: 'No se pudo validar el cambio de contraseña.' }, { status: 401 });
    }
  }

  const actor = await resolveFirebaseActor(idToken);
  if (!actor) return NextResponse.json({ error: 'Usuario sin acceso al panel.' }, { status: 403 });
  if (actor.forcePasswordChange) {
    return NextResponse.json({ ok: true, actor, forcePasswordChange: true });
  }
  return NextResponse.json({ ok: true, actor, forcePasswordChange: false });
}

export async function GET() {
  const configReady = Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  );
  let adminSdkReady = true;
  try {
    getFirebaseFirestore();
  } catch {
    adminSdkReady = false;
  }
  return NextResponse.json({ ok: true, configReady, adminSdkReady });
}
