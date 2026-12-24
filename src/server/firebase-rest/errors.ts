/** Error con `code` en el mismo formato que firebase-admin (p. ej. 'auth/email-already-exists'). */
export class FirebaseRestError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = 'FirebaseRestError';
    this.code = code;
  }
}

/** Traduce el mensaje de Identity Toolkit (p. ej. 'EMAIL_EXISTS') al código auth/... */
export function mapIdentityError(message: string): string {
  switch (message.split(/[\s:]/)[0]) {
    case 'EMAIL_EXISTS':
      return 'auth/email-already-exists';
    case 'USER_NOT_FOUND':
    case 'EMAIL_NOT_FOUND':
      return 'auth/user-not-found';
    case 'INVALID_EMAIL':
      return 'auth/invalid-email';
    case 'WEAK_PASSWORD':
      return 'auth/invalid-password';
    default:
      return 'auth/internal-error';
  }
}

/** Traduce el estado HTTP/gRPC de Firestore REST a un código interno. */
export function mapFirestoreError(status: number, grpcStatus: string): string {
  if (grpcStatus === 'NOT_FOUND' || status === 404) return 'not-found';
  if (grpcStatus === 'ALREADY_EXISTS') return 'already-exists';
  if (grpcStatus === 'ABORTED') return 'aborted';
  if (grpcStatus === 'FAILED_PRECONDITION') return 'failed-precondition';
  if (grpcStatus === 'PERMISSION_DENIED') return 'permission-denied';
  return 'internal';
}
