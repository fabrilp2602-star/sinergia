import { NextResponse } from 'next/server';
import {
  authenticateAdmin,
  claimInitialAdmin,
  getAuthSetupStatus,
} from '@/server/security/auth';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';

export async function GET() {
  return NextResponse.json({
    ok: true,
    ...getAuthSetupStatus(),
  });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit('admin_auth', ip, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Demasiados intentos de acceso. Espera unos minutos.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: { action?: 'login' | 'setup'; email?: string; password?: string };
  try {
    body = (await request.json()) as {
      action?: 'login' | 'setup';
      email?: string;
      password?: string;
    };
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (body.action === 'setup') {
    const result = claimInitialAdmin(email, password);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({
      ok: true,
      token: result.token,
      actor: result.actor,
    });
  }

  const result = authenticateAdmin(email, password);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    token: result.token,
    actor: result.actor,
  });
}
