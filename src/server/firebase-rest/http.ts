import { FirebaseRestError } from './errors';
import { clearAccessTokenCache, getAccessToken } from './oauth';

interface RestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** Traduce (estado HTTP, mensaje, estado gRPC) al código de error interno. */
  mapError: (status: number, message: string, grpcStatus: string) => string;
}

interface GoogleErrorBody {
  error?: { message?: string; status?: string };
}

/** Llamada autenticada a una API REST de Google. Ante un 401 renueva el token una vez. */
export async function restRequest<T = unknown>(url: string, options: RestOptions): Promise<T> {
  const send = async () =>
    fetch(url, {
      method: options.method ?? 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
      headers: {
        Authorization: `Bearer ${await getAccessToken()}`,
        'Content-Type': 'application/json',
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });

  let res = await send();
  if (res.status === 401) {
    clearAccessTokenCache();
    res = await send();
  }
  if (res.ok) return (await res.json()) as T;

  // runQuery devuelve los errores dentro de un arreglo.
  const raw = (await res.json().catch(() => ({}))) as GoogleErrorBody | GoogleErrorBody[];
  const error = (Array.isArray(raw) ? raw[0] : raw)?.error ?? {};
  const message = error.message ?? `HTTP ${res.status}`;
  throw new FirebaseRestError(options.mapError(res.status, message, error.status ?? ''), message);
}
