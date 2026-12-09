import 'server-only';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

interface FirebaseServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
}

function readServiceAccount(): FirebaseServiceAccount {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (!raw) {
    throw new Error('Almacenamiento administrativo no configurado.');
  }

  try {
    const serviceAccount = JSON.parse(raw) as Partial<FirebaseServiceAccount>;
    if (
      typeof serviceAccount.project_id !== 'string' ||
      typeof serviceAccount.client_email !== 'string' ||
      typeof serviceAccount.private_key !== 'string'
    ) {
      throw new Error('Invalid service account fields.');
    }
    return serviceAccount as FirebaseServiceAccount;
  } catch {
    throw new Error('Credenciales de almacenamiento administrativo inválidas.');
  }
}

let firestoreInstance: Firestore | undefined;
let authInstance: Auth | undefined;

function getAdminApp() {
  if (getApps()[0]) return getApps()[0]!;
  const serviceAccount = readServiceAccount();
  return initializeApp({
    credential: cert({
      projectId: serviceAccount.project_id,
      clientEmail: serviceAccount.client_email,
      privateKey: serviceAccount.private_key,
    }),
    projectId: serviceAccount.project_id,
  });
}

export function getFirebaseFirestore(): Firestore {
  if (firestoreInstance) return firestoreInstance;
  firestoreInstance = getFirestore(getAdminApp());
  return firestoreInstance;
}

export function getFirebaseAuth(): Auth {
  if (authInstance) return authInstance;
  authInstance = getAuth(getAdminApp());
  return authInstance;
}
