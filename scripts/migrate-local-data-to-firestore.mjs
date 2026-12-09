import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON ?? '{}');
if (!serviceAccount.project_id || !serviceAccount.client_email || !serviceAccount.private_key) {
  throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON no está configurado correctamente.');
}

const app =
  getApps()[0] ??
  initializeApp({
    credential: cert({
      projectId: serviceAccount.project_id,
      clientEmail: serviceAccount.client_email,
      privateKey: serviceAccount.private_key,
    }),
    projectId: serviceAccount.project_id,
  });
const firestore = getFirestore(app);
const sourcePath = path.resolve(process.cwd(), '.data', 'sinergia-platform.json');
const sourceText = await readFile(sourcePath, 'utf8');
const source = JSON.parse(sourceText);
const sourceHash = createHash('sha256').update(sourceText).digest('hex');
const migrationRef = firestore.doc('sinergia_platform_migrations/local_json_v1');

const collectionNames = {
  adminCredential: 'sinergia_platform_admin_credentials',
  leads: 'sinergia_platform_leads',
  clients: 'sinergia_platform_clients',
  projects: 'sinergia_platform_projects',
  tasks: 'sinergia_platform_tasks',
  quotes: 'sinergia_platform_quotes',
  orders: 'sinergia_platform_orders',
  payments: 'sinergia_platform_payments',
  processedWebhookEvents: 'sinergia_platform_processed_events',
  conversations: 'sinergia_platform_conversations',
  mediaAssets: 'sinergia_platform_media_assets',
  auditLogs: 'sinergia_platform_audit_logs',
};
const docId = (id) => Buffer.from(String(id), 'utf8').toString('base64url') || '_empty';
const clean = (value) => JSON.parse(JSON.stringify(value));
const stable = (value) => {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, stable(item)])
    );
  }
  return value;
};
const entries = new Map();
const add = (documentPath, data) => entries.set(documentPath, clean(data));

if (source.adminCredential) {
  add(`${collectionNames.adminCredential}/owner`, source.adminCredential);
}

for (const key of [
  'leads',
  'clients',
  'projects',
  'tasks',
  'quotes',
  'orders',
  'payments',
  'mediaAssets',
  'auditLogs',
]) {
  for (const record of Array.isArray(source[key]) ? source[key] : []) {
    add(`${collectionNames[key]}/${docId(record.id)}`, record);
  }
}

for (const eventId of Array.isArray(source.processedWebhookEvents)
  ? source.processedWebhookEvents
  : []) {
  add(`${collectionNames.processedWebhookEvents}/${docId(eventId)}`, { eventId });
}

for (const conversation of Array.isArray(source.conversations) ? source.conversations : []) {
  const { messages = [], ...metadata } = conversation;
  const parentPath = `${collectionNames.conversations}/${docId(conversation.id)}`;
  add(parentPath, metadata);
  for (const message of messages) {
    add(`${parentPath}/messages/${docId(message.id)}`, {
      ...message,
      conversationId: conversation.id,
    });
  }
}

const existingMarker = await migrationRef.get();
if (existingMarker.exists) {
  if (existingMarker.get('sourceHash') === sourceHash) {
    console.log(JSON.stringify({ alreadyMigrated: true, documentCount: entries.size }));
    process.exit(0);
  }
  throw new Error('Ya existe una migración local con otro contenido; no se alteró Firestore.');
}

const toCreate = [];
for (const [documentPath, data] of entries) {
  const reference = firestore.doc(documentPath);
  const existing = await reference.get();
  if (!existing.exists) {
    toCreate.push([reference, data]);
    continue;
  }
  if (JSON.stringify(stable(clean(existing.data()))) !== JSON.stringify(stable(data))) {
    throw new Error('Se detectaron datos distintos en Firestore; no se sobrescribió nada.');
  }
}

for (let index = 0; index < toCreate.length; index += 400) {
  const batch = firestore.batch();
  for (const [reference, data] of toCreate.slice(index, index + 400)) {
    batch.create(reference, data);
  }
  await batch.commit();
}

for (const [documentPath, data] of entries) {
  const snapshot = await firestore.doc(documentPath).get();
  if (
    !snapshot.exists ||
    JSON.stringify(stable(clean(snapshot.data()))) !== JSON.stringify(stable(data))
  ) {
    throw new Error('La validación remota falló; se conserva el archivo local.');
  }
}

const counts = {};
for (const [key, collection] of Object.entries(collectionNames)) {
  counts[key] = key === 'adminCredential'
    ? Number(Boolean(source.adminCredential))
    : Array.isArray(source[key])
      ? source[key].length
      : 0;
}
counts.conversationMessages = (source.conversations ?? []).reduce(
  (total, conversation) => total + (conversation.messages?.length ?? 0),
  0
);

await migrationRef.create({
  sourceHash,
  documentCount: entries.size,
  counts,
  completedAt: new Date().toISOString(),
});

console.log(JSON.stringify({ migrated: true, documentCount: entries.size, counts }));
