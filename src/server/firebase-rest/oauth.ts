import { SignJWT, importPKCS8 } from 'jose';
import { getServiceAccount } from './config';
import { FirebaseRestError } from './errors';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPES = [
  'https://www.googleapis.com/auth/datastore',
  'https://www.googleapis.com/auth/identitytoolkit',
].join(' ');

// Solo se cachea el valor, nunca la promesa: Workers no permite compartir E/S entre solicitudes.
let tokenCache: { value: string; expiresAt: number } | null = null;

export function clearAccessTokenCache(): void {
  tokenCache = null;
}

async function signAssertion(): Promise<string> {
  const { clientEmail, privateKey } = getServiceAccount();
  let key: Awaited<ReturnType<typeof importPKCS8>>;
  try {
    key = await importPKCS8(privateKey, 'RS256');
  } catch {
    // Sin detalles de la clave en el mensaje.
    throw new Error('La clave privada de FIREBASE_SERVICE_ACCOUNT_JSON es inválida.');
  }
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({ iss: clientEmail, scope: SCOPES, aud: TOKEN_URL })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key);
}

/** Access token de la cuenta de servicio, cacheado hasta un minuto antes de expirar. */
export async function getAccessToken(): Promise<string> {
  if (tokenCache && tokenCache.expiresAt - 60_000 > Date.now()) return tokenCache.value;

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: await signAssertion(),
    }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
  };
  if (!res.ok || !data.access_token) {
    throw new FirebaseRestError(
      'auth/internal-error',
      `No se pudo obtener el token de servicio (HTTP ${res.status}${data.error ? `: ${data.error}` : ''}).`
    );
  }
  tokenCache = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
  return data.access_token;
}
