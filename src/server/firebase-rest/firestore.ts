import { getServiceAccount } from './config';
import { FirebaseRestError, mapFirestoreError } from './errors';
import { fromFirestoreFields, toFirestoreFields, type FirestoreValue } from './firestore-values';
import { restRequest } from './http';

const MAX_TRANSACTION_ATTEMPTS = 5;

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- igual que DocumentData de firebase-admin
export type DocumentData = Record<string, any>;

interface RawDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
}

type RawWrite =
  | { update: { name: string; fields: Record<string, FirestoreValue> } }
  | { delete: string };

export interface DocumentSnapshot {
  id: string;
  ref: DocumentReference;
  exists: boolean;
  data(): DocumentData | undefined;
}

export interface QueryDocumentSnapshot extends DocumentSnapshot {
  exists: true;
  data(): DocumentData;
}

export interface QuerySnapshot {
  docs: QueryDocumentSnapshot[];
}

export interface CollectionReference {
  path: string;
  doc(id: string): DocumentReference;
  get(): Promise<QuerySnapshot>;
}

export interface DocumentReference {
  id: string;
  path: string;
  collection(name: string): CollectionReference;
  get(): Promise<DocumentSnapshot>;
  /** Falla si el documento ya existe. */
  create(data: DocumentData): Promise<void>;
  /** Reemplaza solo los campos enviados; falla si el documento no existe. */
  update(data: DocumentData): Promise<void>;
}

export interface Transaction {
  get(query: CollectionReference): Promise<QuerySnapshot>;
  set(reference: DocumentReference, data: DocumentData): void;
  delete(reference: DocumentReference): void;
}

const mapError = (status: number, _message: string, grpc: string) => mapFirestoreError(status, grpc);

function databaseName(): string {
  return `projects/${getServiceAccount().projectId}/databases/(default)/documents`;
}

function documentsUrl(path = ''): string {
  const encoded = path.split('/').filter(Boolean).map(encodeURIComponent).join('/');
  return `https://firestore.googleapis.com/v1/${databaseName()}${encoded ? `/${encoded}` : ''}`;
}

function assertSegment(segment: string): void {
  if (!segment || segment.includes('/') || segment === '.' || segment === '..') {
    throw new FirebaseRestError('invalid-argument', 'Identificador de documento no válido.');
  }
}

function fieldPath(name: string): string {
  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) return name;
  return `\`${name.replace(/\\/g, '\\\\').replace(/`/g, '\\`')}\``;
}

async function runQuery(path: string, transaction?: string): Promise<QuerySnapshot> {
  const separator = path.lastIndexOf('/');
  const parent = separator === -1 ? '' : path.slice(0, separator);
  const rows = await restRequest<Array<{ document?: RawDocument }>>(`${documentsUrl(parent)}:runQuery`, {
    method: 'POST',
    body: {
      structuredQuery: { from: [{ collectionId: path.slice(separator + 1) }] },
      ...(transaction ? { transaction } : {}),
    },
    mapError,
  });
  return {
    docs: rows.flatMap(({ document }) => {
      if (!document) return [];
      const id = document.name.slice(document.name.lastIndexOf('/') + 1);
      const data = fromFirestoreFields(document.fields ?? {});
      return [{ id, ref: documentRef(`${path}/${id}`), exists: true as const, data: () => data }];
    }),
  };
}

function collectionRef(path: string): CollectionReference {
  return {
    path,
    doc(id) {
      assertSegment(id);
      return documentRef(`${path}/${id}`);
    },
    get: () => runQuery(path),
  };
}

function documentRef(path: string): DocumentReference {
  const id = path.slice(path.lastIndexOf('/') + 1);
  const patch = async (data: DocumentData, query: URLSearchParams) => {
    await restRequest(`${documentsUrl(path)}?${query}`, {
      method: 'PATCH',
      body: { fields: toFirestoreFields(data) },
      mapError,
    });
  };

  const ref: DocumentReference = {
    id,
    path,
    collection(name) {
      assertSegment(name);
      return collectionRef(`${path}/${name}`);
    },
    async get() {
      try {
        const raw = await restRequest<RawDocument>(documentsUrl(path), { mapError });
        const data = fromFirestoreFields(raw.fields ?? {});
        return { id, ref, exists: true, data: () => data };
      } catch (error) {
        if (error instanceof FirebaseRestError && error.code === 'not-found') {
          return { id, ref, exists: false, data: () => undefined };
        }
        throw error;
      }
    },
    create: (data) => patch(data, new URLSearchParams({ 'currentDocument.exists': 'false' })),
    update(data) {
      const query = new URLSearchParams({ 'currentDocument.exists': 'true' });
      for (const key of Object.keys(data)) {
        if (data[key] !== undefined) query.append('updateMask.fieldPaths', fieldPath(key));
      }
      return patch(data, query);
    },
  };
  return ref;
}

function post<T>(action: string, body: unknown): Promise<T> {
  return restRequest<T>(`${documentsUrl()}:${action}`, { method: 'POST', body, mapError });
}

/**
 * Transacción de lectura y escritura. Si otra escritura toca los mismos datos, Firestore responde
 * ABORTED y se repite completa: `updater` puede ejecutarse más de una vez.
 */
async function runTransaction<T>(updater: (transaction: Transaction) => Promise<T>): Promise<T> {
  let retryTransaction: string | undefined;

  for (let attempt = 1; ; attempt += 1) {
    const { transaction } = await post<{ transaction: string }>('beginTransaction', {
      options: { readWrite: retryTransaction ? { retryTransaction } : {} },
    });
    const writes: RawWrite[] = [];
    try {
      const result = await updater({
        get: (query) => runQuery(query.path, transaction),
        set(reference, data) {
          writes.push({
            update: { name: `${databaseName()}/${reference.path}`, fields: toFirestoreFields(data) },
          });
        },
        delete(reference) {
          writes.push({ delete: `${databaseName()}/${reference.path}` });
        },
      });
      await post('commit', { transaction, writes });
      return result;
    } catch (error) {
      await post('rollback', { transaction }).catch(() => undefined);
      const aborted = error instanceof FirebaseRestError && error.code === 'aborted';
      if (!aborted || attempt >= MAX_TRANSACTION_ATTEMPTS) throw error;
      retryTransaction = transaction;
      await new Promise((resolve) => setTimeout(resolve, 2 ** attempt * 50 * (1 + Math.random())));
    }
  }
}

/** Subconjunto de firebase-admin/firestore que usa la plataforma, sobre la API REST. */
export function createFirestoreClient() {
  // Valida la credencial al crear el cliente, igual que firebase-admin.
  getServiceAccount();

  return {
    collection(name: string): CollectionReference {
      assertSegment(name);
      return collectionRef(name);
    },
    doc: (path: string): DocumentReference => documentRef(path),
    runTransaction,
  };
}

export type Firestore = ReturnType<typeof createFirestoreClient>;
