import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import type { Permission, RoleName } from '@/types/platform';
import { appendAuditLog, mutateDatabase, readDatabase } from '@/server/db/store';
import { hasPermission } from './permissions';

const globalForSecret = globalThis as typeof globalThis & {
  __sinergiaSessionSecret?: string;
};

function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (!globalForSecret.__sinergiaSessionSecret) {
    globalForSecret.__sinergiaSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForSecret.__sinergiaSessionSecret;
}

export interface SessionActor {
  email: string;
  role: RoleName;
  exp: number;
}

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const usedSalt = salt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return { hash: derived, salt: usedSalt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const candidate = crypto.scryptSync(password, salt, 64);
  const target = Buffer.from(hash, 'hex');
  if (candidate.length !== target.length) return false;
  return crypto.timingSafeEqual(candidate, target);
}

export function signSessionToken(actor: Omit<SessionActor, 'exp'>, ttlHours = 12): string {
  const payload: SessionActor = {
    email: actor.email,
    role: actor.role,
    exp: Date.now() + ttlHours * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): SessionActor | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, signature] = parts;
  if (!encoded || !signature) return null;

  const expected = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionActor;
    if (!parsed.email || !parsed.role || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAuthSetupStatus(): {
  envPasscodeConfigured: boolean;
  adminClaimed: boolean;
  needsInitialSetup: boolean;
  adminEmailHint: string;
} {
  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  const envPasscodeConfigured = Boolean(envPasscode && envPasscode.length >= 6);
  const db = readDatabase();
  const adminClaimed = Boolean(db.adminCredential);

  return {
    envPasscodeConfigured,
    adminClaimed,
    needsInitialSetup: !envPasscodeConfigured && !adminClaimed,
    adminEmailHint: db.adminCredential?.email ?? 'PABLOFGARCIAF@gmail.com',
  };
}

export function claimInitialAdmin(email: string, password: string): {
  ok: boolean;
  error?: string;
  token?: string;
  actor?: { email: string; role: RoleName };
} {
  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  if (envPasscode && envPasscode.length >= 6) {
    return {
      ok: false,
      error: 'El acceso administrativo ya está configurado mediante variable de entorno.',
    };
  }

  const trimmedEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    return { ok: false, error: 'Ingresa un correo electrónico válido.' };
  }
  if (password.length < 8) {
    return {
      ok: false,
      error: 'La contraseña inicial debe tener al menos 8 caracteres.',
    };
  }

  return mutateDatabase((db) => {
    if (db.adminCredential) {
      return {
        ok: false,
        error: 'El administrador inicial ya fue reclamado. Inicia sesión con tu contraseña.',
      };
    }

    const { hash, salt } = hashPassword(password);
    db.adminCredential = {
      email: trimmedEmail,
      role: 'owner',
      passwordHash: hash,
      salt,
      claimedAt: new Date().toISOString(),
    };

    appendAuditLog(db, {
      actor: trimmedEmail,
      role: 'owner',
      action: 'admin.setup.claimed',
      entity: 'admin_credential',
      entityId: 'primary_owner',
      outcome: 'success',
      detail: 'Configuración inicial de acceso administrativo completada.',
    });

    const token = signSessionToken({ email: trimmedEmail, role: 'owner' });
    return { ok: true, token, actor: { email: trimmedEmail, role: 'owner' } };
  });
}

export function authenticateAdmin(email: string, password: string): {
  ok: boolean;
  error?: string;
  token?: string;
  actor?: { email: string; role: RoleName };
} {
  const trimmedEmail = email.trim().toLowerCase() || 'owner@sinergia.ing';
  const envPasscode = process.env.ADMIN_PASSCODE?.trim();

  if (envPasscode && envPasscode.length >= 6) {
    const a = Buffer.from(password);
    const b = Buffer.from(envPasscode);
    const matches = a.length === b.length && crypto.timingSafeEqual(a, b);
    if (!matches) {
      mutateDatabase((db) => {
        appendAuditLog(db, {
          actor: trimmedEmail,
          role: 'anonymous',
          action: 'admin.login',
          entity: 'session',
          entityId: 'env_passcode',
          outcome: 'denied',
        });
      });
      return { ok: false, error: 'Credenciales inválidas.' };
    }
    const token = signSessionToken({ email: trimmedEmail, role: 'owner' });
    mutateDatabase((db) => {
      appendAuditLog(db, {
        actor: trimmedEmail,
        role: 'owner',
        action: 'admin.login',
        entity: 'session',
        entityId: 'env_passcode',
        outcome: 'success',
      });
    });
    return { ok: true, token, actor: { email: trimmedEmail, role: 'owner' } };
  }

  const db = readDatabase();
  if (!db.adminCredential) {
    return {
      ok: false,
      error: 'Aún no se ha configurado la contraseña inicial del administrador.',
    };
  }

  const emailMatches = trimmedEmail === db.adminCredential.email;
  const passMatches = verifyPassword(
    password,
    db.adminCredential.passwordHash,
    db.adminCredential.salt
  );

  if (!emailMatches || !passMatches) {
    mutateDatabase((state) => {
      appendAuditLog(state, {
        actor: trimmedEmail,
        role: 'anonymous',
        action: 'admin.login',
        entity: 'session',
        entityId: 'local_owner',
        outcome: 'denied',
      });
    });
    return { ok: false, error: 'Correo o contraseña incorrectos.' };
  }

  const token = signSessionToken({
    email: db.adminCredential.email,
    role: db.adminCredential.role,
  });

  mutateDatabase((state) => {
    appendAuditLog(state, {
      actor: db.adminCredential!.email,
      role: db.adminCredential!.role,
      action: 'admin.login',
      entity: 'session',
      entityId: 'local_owner',
      outcome: 'success',
    });
  });

  return {
    ok: true,
    token,
    actor: { email: db.adminCredential.email, role: db.adminCredential.role },
  };
}

export function requireAdminAuth(
  request: Request,
  requiredPermission?: Permission
): { ok: true; actor: SessionActor } | { ok: false; response: NextResponse } {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Se requiere autenticación administrativa.' },
        { status: 401 }
      ),
    };
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const actor = verifySessionToken(token);
  if (!actor) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Sesión inválida o expirada. Inicia sesión nuevamente.' },
        { status: 401 }
      ),
    };
  }

  if (requiredPermission && !hasPermission(actor.role, requiredPermission)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'No tienes permisos suficientes para esta operación.' },
        { status: 403 }
      ),
    };
  }

  return { ok: true, actor };
}
