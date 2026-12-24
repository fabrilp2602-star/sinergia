export interface ServiceAccount {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}

let cached: { raw: string; account: ServiceAccount } | null = null;

/**
 * Lee la cuenta de servicio de FIREBASE_SERVICE_ACCOUNT_JSON (solo servidor).
 * Los mensajes de error nunca incluyen el contenido de la credencial.
 */
export function getServiceAccount(): ServiceAccount {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error('Credencial de Firebase Admin no está configurada.');
  if (cached && cached.raw === raw) return cached.account;

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('La credencial FIREBASE_SERVICE_ACCOUNT_JSON no es un JSON válido (revisa comillas y saltos de línea).');
  }
  const projectId = parsed.project_id;
  const clientEmail = parsed.client_email;
  const privateKey = parsed.private_key;
  if (
    typeof projectId !== 'string' || !projectId ||
    typeof clientEmail !== 'string' || !clientEmail ||
    typeof privateKey !== 'string' || !privateKey
  ) {
    throw new Error('La credencial FIREBASE_SERVICE_ACCOUNT_JSON es inválida (project_id, client_email o private_key).');
  }

  const account: ServiceAccount = {
    projectId,
    clientEmail,
    privateKey: privateKey.replace(/\\n/g, '\n'),
  };
  cached = { raw, account };
  return account;
}
