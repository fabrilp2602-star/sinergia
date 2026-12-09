import 'server-only';
import crypto from 'node:crypto';
import type { AuditLogRecord, PlatformDatabase } from '@/types/platform';
import {
  mutateFirestoreDatabase,
  readAdminCredential as readFirestoreAdminCredential,
  readFirestoreDatabase,
  type PlatformStateShape,
} from './firestore-store';

export type { PlatformDatabase };

export function readDatabase(): Promise<PlatformDatabase> {
  return readFirestoreDatabase();
}

export function readAdminCredential(): Promise<PlatformDatabase['adminCredential']> {
  return readFirestoreAdminCredential();
}

export function mutateDatabase<T>(
  updater: (db: PlatformDatabase) => T
): Promise<T> {
  return mutateFirestoreDatabase(updater as (db: PlatformStateShape) => T);
}

export function appendAuditLog(
  db: PlatformDatabase,
  entry: Omit<AuditLogRecord, 'id' | 'at'>
): AuditLogRecord {
  const record: AuditLogRecord = {
    id: `aud_${crypto.randomBytes(6).toString('hex')}`,
    at: new Date().toISOString(),
    ...entry,
  };
  db.auditLogs.unshift(record);
  if (db.auditLogs.length > 500) {
    db.auditLogs = db.auditLogs.slice(0, 500);
  }
  return record;
}

export function generateId(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}
