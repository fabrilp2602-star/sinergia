import 'server-only';
import type {
  CollectionReference,
  DocumentData,
  Firestore,
  QuerySnapshot,
  Transaction,
} from 'firebase-admin/firestore';
import { getFirebaseFirestore } from './firebase-admin';
import type { PlatformDatabase } from '@/types/platform';
import { DEFAULT_MEDIA_ASSETS } from './platform-defaults';

const COLLECTION_SPECS = [
  { key: 'adminCredential', name: 'sinergia_platform_admin_credentials' },
  { key: 'leads', name: 'sinergia_platform_leads' },
  { key: 'clients', name: 'sinergia_platform_clients' },
  { key: 'projects', name: 'sinergia_platform_projects' },
  { key: 'tasks', name: 'sinergia_platform_tasks' },
  { key: 'quotes', name: 'sinergia_platform_quotes' },
  { key: 'orders', name: 'sinergia_platform_orders' },
  { key: 'payments', name: 'sinergia_platform_payments' },
  { key: 'processedWebhookEvents', name: 'sinergia_platform_processed_events' },
  { key: 'conversations', name: 'sinergia_platform_conversations' },
  { key: 'mediaAssets', name: 'sinergia_platform_media_assets' },
  { key: 'auditLogs', name: 'sinergia_platform_audit_logs' },
] as const;

type CollectionKey = (typeof COLLECTION_SPECS)[number]['key'];
type QueryReader = (
  query: CollectionReference<DocumentData>
) => Promise<QuerySnapshot<DocumentData>>;
type StoredDocument = { path: string; data: DocumentData };

export interface PlatformStateShape {
  version: number;
  adminCredential: PlatformDatabase['adminCredential'];
  leads: PlatformDatabase['leads'];
  clients: PlatformDatabase['clients'];
  projects: PlatformDatabase['projects'];
  tasks: PlatformDatabase['tasks'];
  quotes: PlatformDatabase['quotes'];
  orders: PlatformDatabase['orders'];
  payments: PlatformDatabase['payments'];
  processedWebhookEvents: PlatformDatabase['processedWebhookEvents'];
  conversations: PlatformDatabase['conversations'];
  mediaAssets: PlatformDatabase['mediaAssets'];
  auditLogs: PlatformDatabase['auditLogs'];
}

function emptyState(): PlatformStateShape {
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
    mediaAssets: [],
    auditLogs: [],
  };
}

function documentId(value: string): string {
  return Buffer.from(value, 'utf8').toString('base64url') || '_empty';
}

function plainDocument(value: unknown): DocumentData {
  return JSON.parse(JSON.stringify(value)) as DocumentData;
}

function stableValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stableValue);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, item]) => [key, stableValue(item)])
    );
  }
  return value;
}

function documentsForState(state: PlatformStateShape): Map<string, DocumentData> {
  const documents = new Map<string, DocumentData>();
  const collectionName = (key: CollectionKey) =>
    COLLECTION_SPECS.find((spec) => spec.key === key)!.name;

  if (state.adminCredential) {
    documents.set(
      `${collectionName('adminCredential')}/owner`,
      plainDocument(state.adminCredential)
    );
  }

  const arrayKeys = [
    'leads',
    'clients',
    'projects',
    'tasks',
    'quotes',
    'orders',
    'payments',
    'mediaAssets',
    'auditLogs',
  ] as const;

  for (const key of arrayKeys) {
    const collection = collectionName(key);
    for (const item of state[key]) {
      documents.set(`${collection}/${documentId(item.id)}`, plainDocument(item));
    }
  }

  const eventsCollection = collectionName('processedWebhookEvents');
  for (const eventId of state.processedWebhookEvents) {
    documents.set(`${eventsCollection}/${documentId(eventId)}`, { eventId });
  }

  const conversationsCollection = collectionName('conversations');
  for (const conversation of state.conversations) {
    const { messages, ...metadata } = conversation;
    const conversationPath = `${conversationsCollection}/${documentId(conversation.id)}`;
    documents.set(conversationPath, plainDocument(metadata));
    for (const message of messages) {
      documents.set(
        `${conversationPath}/messages/${documentId(message.id)}`,
        plainDocument({ ...message, conversationId: conversation.id })
      );
    }
  }

  return documents;
}

async function loadState(db: Firestore, readQuery: QueryReader): Promise<{
  state: PlatformStateShape;
  documents: Map<string, DocumentData>;
}> {
  const state = emptyState();
  const documents = new Map<string, DocumentData>();
  const snapshots = new Map<CollectionKey, QuerySnapshot<DocumentData>>();

  for (const spec of COLLECTION_SPECS) {
    const snapshot = await readQuery(db.collection(spec.name));
    snapshots.set(spec.key, snapshot);
    for (const doc of snapshot.docs) {
      documents.set(doc.ref.path, doc.data());
    }
  }

  for (const spec of COLLECTION_SPECS) {
    const snapshot = snapshots.get(spec.key)!;
    if (spec.key === 'adminCredential') {
      state.adminCredential = snapshot.docs[0]
        ? (snapshot.docs[0].data() as PlatformDatabase['adminCredential'])
        : null;
      continue;
    }
    if (spec.key === 'processedWebhookEvents') {
      state.processedWebhookEvents = snapshot.docs
        .map((doc) => doc.get('eventId'))
        .filter((value): value is string => typeof value === 'string');
      continue;
    }
    if (spec.key === 'conversations') {
      const conversations: PlatformDatabase['conversations'] = snapshot.docs.map((doc) => ({
        ...(doc.data() as Omit<PlatformDatabase['conversations'][number], 'messages'>),
        messages: [],
      }));
      state.conversations = conversations;

      const messageSnapshots = await Promise.all(
        snapshot.docs.map((doc) => readQuery(doc.ref.collection('messages')))
      );
      messageSnapshots.forEach((messageSnapshot, index) => {
        for (const messageDoc of messageSnapshot.docs) {
          const { conversationId: _conversationId, ...message } = messageDoc.data();
          documents.set(messageDoc.ref.path, messageDoc.data());
          conversations[index].messages.push(
            message as PlatformDatabase['conversations'][number]['messages'][number]
          );
        }
      });
      continue;
    }
    state[spec.key] = snapshot.docs.map((doc) => doc.data()) as never;
  }

  return { state, documents };
}

function sameDocument(a: DocumentData, b: DocumentData): boolean {
  return JSON.stringify(stableValue(a)) === JSON.stringify(stableValue(b));
}

export async function readFirestoreDatabase(): Promise<PlatformStateShape> {
  const db = getFirebaseFirestore();
  const { state } = await loadState(db, (query) => query.get());
  if (state.mediaAssets.length === 0) {
    state.mediaAssets = DEFAULT_MEDIA_ASSETS.map((asset) => ({ ...asset }));
  }
  return state;
}

export async function readAdminCredential(): Promise<PlatformDatabase['adminCredential']> {
  const credential = await getFirebaseFirestore()
    .collection('sinergia_platform_admin_credentials')
    .doc('owner')
    .get();
  return credential.exists
    ? (credential.data() as PlatformDatabase['adminCredential'])
    : null;
}

export async function mutateFirestoreDatabase<T>(
  updater: (state: PlatformStateShape) => T
): Promise<T> {
  const db = getFirebaseFirestore();
  return db.runTransaction(async (transaction: Transaction) => {
    const { state, documents: existing } = await loadState(db, (query) =>
      transaction.get(query)
    );
    if (state.mediaAssets.length === 0) {
      state.mediaAssets = DEFAULT_MEDIA_ASSETS.map((asset) => ({ ...asset }));
    }
    const nextState = JSON.parse(JSON.stringify(state)) as PlatformStateShape;
    const result = updater(nextState);
    const next = documentsForState(nextState);
    const writes: Array<{ path: string; data?: DocumentData }> = [];

    for (const [path, data] of next) {
      const previous = existing.get(path);
      if (!previous || !sameDocument(previous, data)) writes.push({ path, data });
    }
    for (const path of existing.keys()) {
      if (!next.has(path)) writes.push({ path });
    }

    if (writes.length > 400) {
      throw new Error('La operación supera el límite seguro de escritura transaccional.');
    }

    for (const write of writes) {
      const reference = db.doc(write.path);
      if (write.data) transaction.set(reference, write.data);
      else transaction.delete(reference);
    }

    return result;
  });
}

