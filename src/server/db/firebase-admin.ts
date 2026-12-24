import 'server-only';
import { createAuthClient, type AuthClient } from '@/server/firebase-rest/auth';
import { createFirestoreClient, type Firestore } from '@/server/firebase-rest/firestore';

/**
 * Servicios administrativos de Firebase sobre sus API REST. El SDK firebase-admin
 * genera código en tiempo de ejecución y no puede correr en Cloudflare Workers.
 */
export function getFirebaseFirestore(): Firestore {
  return createFirestoreClient();
}

export function getFirebaseAuth(): AuthClient {
  return createAuthClient();
}
