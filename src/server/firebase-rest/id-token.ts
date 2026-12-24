import { createRemoteJWKSet, errors, jwtVerify, type JWTPayload } from 'jose';
import { FirebaseRestError } from './errors';

const SECURETOKEN_JWKS = new URL(
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com',
);
const jwks = createRemoteJWKSet(SECURETOKEN_JWKS, {
  cacheMaxAge: 60 * 60 * 1000,
  cooldownDuration: 30 * 1000,
});

export interface DecodedIdToken {
  uid: string;
  email?: string;
  email_verified?: boolean;
  iat: number;
  auth_time: number;
  [claim: string]: unknown;
}

/**
 * Verifica la firma RS256 contra las llaves de securetoken y las reglas de Firebase
 * (issuer, audience, exp/iat/auth_time). No comprueba revocación.
 */
export async function verifyFirebaseIdToken(token: string, projectId: string): Promise<DecodedIdToken> {
  let payload: JWTPayload;
  try {
    const result = await jwtVerify(token, jwks, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
      algorithms: ['RS256'],
    });
    payload = result.payload;
  } catch (error) {
    const code = error instanceof errors.JWTExpired ? 'auth/id-token-expired' : 'auth/argument-error';
    throw new FirebaseRestError(code, 'El token de ID no es válido.');
  }

  const now = Math.floor(Date.now() / 1000);
  const uid = payload.sub;
  if (typeof uid !== 'string' || !uid || uid.length > 128) {
    throw new FirebaseRestError('auth/argument-error', 'El token de ID no tiene un uid válido.');
  }
  if (typeof payload.auth_time !== 'number' || payload.auth_time > now + 300) {
    throw new FirebaseRestError('auth/argument-error', 'El token de ID tiene auth_time inválido.');
  }
  if (typeof payload.iat !== 'number') {
    throw new FirebaseRestError('auth/argument-error', 'El token de ID no tiene iat.');
  }
  return { ...payload, uid, iat: payload.iat, auth_time: payload.auth_time };
}
