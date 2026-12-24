import { getServiceAccount } from './config';
import { FirebaseRestError, mapIdentityError } from './errors';
import { restRequest } from './http';
import { verifyFirebaseIdToken, type DecodedIdToken } from './id-token';

interface IdentityUser {
  localId: string;
  email?: string;
  disabled?: boolean;
  passwordHash?: string;
  /** Segundos (string). Las sesiones iniciadas antes de este instante están revocadas. */
  validSince?: string;
}

export interface UserRecord {
  uid: string;
  email?: string;
  disabled: boolean;
  passwordHash?: string;
}

// Google devuelve este valor cuando la cuenta de servicio no puede leer hashes.
const REDACTED_HASH = btoa('REDACTED');

function identityRequest<T>(path: string, body: unknown): Promise<T> {
  const { projectId } = getServiceAccount();
  return restRequest<T>(
    `https://identitytoolkit.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/${path}`,
    { method: 'POST', body, mapError: (_status, message) => mapIdentityError(message) }
  );
}

async function lookupUser(uid: string): Promise<IdentityUser> {
  const res = await identityRequest<{ users?: IdentityUser[] }>('accounts:lookup', { localId: [uid] });
  const user = res.users?.[0];
  if (!user) throw new FirebaseRestError('auth/user-not-found', 'No se encontró el usuario.');
  return user;
}

/** Subconjunto de firebase-admin/auth que usa la plataforma, sobre Identity Toolkit REST. */
export function createAuthClient() {
  const getUser = async (uid: string): Promise<UserRecord> => {
    const user = await lookupUser(uid);
    return {
      uid: user.localId,
      email: user.email,
      disabled: user.disabled === true,
      passwordHash: user.passwordHash === REDACTED_HASH ? undefined : user.passwordHash,
    };
  };

  return {
    getUser,

    async createUser(input: {
      email: string;
      password: string;
      emailVerified: boolean;
      disabled: boolean;
    }): Promise<UserRecord> {
      const { localId } = await identityRequest<{ localId: string }>('accounts', input);
      return getUser(localId);
    },

    async deleteUser(uid: string): Promise<void> {
      await identityRequest('accounts:delete', { localId: uid });
    },

    async verifyIdToken(token: string, checkRevoked = false): Promise<DecodedIdToken> {
      const decoded = await verifyFirebaseIdToken(token, getServiceAccount().projectId);
      if (checkRevoked) {
        const user = await lookupUser(decoded.uid);
        if (user.disabled) {
          throw new FirebaseRestError('auth/user-disabled', 'La cuenta está deshabilitada.');
        }
        if (user.validSince && decoded.auth_time < Number(user.validSince)) {
          throw new FirebaseRestError('auth/id-token-revoked', 'La sesión fue revocada.');
        }
      }
      return decoded;
    },
  };
}

export type AuthClient = ReturnType<typeof createAuthClient>;
