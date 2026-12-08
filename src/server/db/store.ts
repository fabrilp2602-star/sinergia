import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AuditLogRecord,
  MediaAssetRecord,
  PlatformDatabase,
} from '@/types/platform';

// En Vercel el sistema de archivos del proyecto es de solo lectura: se usa /tmp (no persistente).
const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'sinergia-data')
  : path.resolve(process.cwd(), '.data');
const DATA_FILE = path.resolve(DATA_DIR, 'sinergia-platform.json');

const DEFAULT_MEDIA_ASSETS: MediaAssetRecord[] = [
  {
    id: 'media-brand-mark',
    title: 'Símbolo geométrico SinergIA Tech',
    type: 'image',
    url: '/images/brand/sinergia-icon.png',
    altText: 'Símbolo institucional de SinergIA Tech',
    brandUnit: 'SinergIA Tech',
    reviewStatus: 'aprobado',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'media-og-card',
    title: 'Tarjeta Open Graph SinergIA Tech',
    type: 'image',
    url: '/images/og/sinergia-og.svg',
    altText: 'SinergIA Tech — De la idea al sistema. Del sistema al crecimiento.',
    brandUnit: 'SinergIA Tech',
    reviewStatus: 'aprobado',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

function createEmptyDb(): PlatformDatabase {
  return {
    version: 1,
    adminCredential: null,
    leads: [],
    clients: [],
    projects: [],
    tasks: [],
    quotes: [],
    orders: [],
    payments: [],
    processedWebhookEvents: [],
    conversations: [],
    mediaAssets: DEFAULT_MEDIA_ASSETS,
    auditLogs: [],
  };
}

function ensureConfinedDataPath() {
  if (!DATA_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Ruta de almacenamiento fuera del directorio permitido.');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o750 });
  }
}

export function readDatabase(): PlatformDatabase {
  ensureConfinedDataPath();
  if (!fs.existsSync(DATA_FILE)) {
    const empty = createEmptyDb();
    writeDatabase(empty);
    return empty;
  }

  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PlatformDatabase>;
    const base = createEmptyDb();
    return {
      ...base,
      ...parsed,
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      clients: Array.isArray(parsed.clients) ? parsed.clients : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      payments: Array.isArray(parsed.payments) ? parsed.payments : [],
      processedWebhookEvents: Array.isArray(parsed.processedWebhookEvents)
        ? parsed.processedWebhookEvents
        : [],
      conversations: Array.isArray(parsed.conversations) ? parsed.conversations : [],
      mediaAssets:
        Array.isArray(parsed.mediaAssets) && parsed.mediaAssets.length > 0
          ? parsed.mediaAssets
          : DEFAULT_MEDIA_ASSETS,
      auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
    };
  } catch {
    return createEmptyDb();
  }
}

export function writeDatabase(db: PlatformDatabase): void {
  ensureConfinedDataPath();
  const tempFile = path.resolve(
    DATA_DIR,
    `sinergia-platform.${crypto.randomBytes(6).toString('hex')}.tmp`
  );
  if (!tempFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Ruta temporal inválida.');
  }
  fs.writeFileSync(tempFile, JSON.stringify(db, null, 2), { encoding: 'utf8', mode: 0o640 });
  fs.renameSync(tempFile, DATA_FILE);
}

export function mutateDatabase<T>(updater: (db: PlatformDatabase) => T): T {
  const db = readDatabase();
  const result = updater(db);
  writeDatabase(db);
  return result;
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
