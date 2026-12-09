import type { Permission } from '@/types/platform';
import { authorizeFirebaseRequest, type FirebaseActor } from './firebase-auth';

export type SessionActor = FirebaseActor;

export function requireAdminAuth(request: Request, requiredPermission?: Permission) {
  return authorizeFirebaseRequest(request, requiredPermission);
}
