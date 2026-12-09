import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { emitKeypressEvents } from 'node:readline';

async function readHiddenPassword() {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== 'function') {
    throw new Error('No hay terminal interactiva. Define SINERGIA_SUPER_INITIAL_PASSWORD solo en tu entorno local.');
  }
  emitKeypressEvents(process.stdin);
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdout.write('Contraseña temporal inicial (no se mostrará): ');
  return new Promise((resolve, reject) => {
    let value = '';
    const cleanup = () => {
      process.stdin.off('keypress', onKeypress);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write('\n');
    };
    const onKeypress = (character, key = {}) => {
      if (key.ctrl && key.name === 'c') { cleanup(); reject(new Error('Operación cancelada.')); return; }
      if (key.name === 'return' || key.name === 'enter') { cleanup(); resolve(value); return; }
      if (key.name === 'backspace') { value = value.slice(0, -1); return; }
      if (!key.ctrl && !key.meta && character) value += character;
    };
    process.stdin.on('keypress', onKeypress);
  });
}

const email = 'info@sinergia.ing';
const projectIdExpected = 'studio-2170619069-35949';
const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
if (!rawServiceAccount) throw new Error('Falta configurar credencial Firebase Admin en el entorno.');

let serviceAccount;
try {
  serviceAccount = JSON.parse(rawServiceAccount);
} catch {
  throw new Error('La credencial Firebase Admin no tiene formato JSON válido.');
}
if (serviceAccount.project_id !== projectIdExpected) {
  throw new Error('El proyecto Firebase indicado no coincide con SinergIA Tech.');
}

const app = getApps()[0] ?? initializeApp({
  credential: cert({
    projectId: serviceAccount.project_id,
    clientEmail: serviceAccount.client_email,
    privateKey: serviceAccount.private_key,
  }),
  projectId: serviceAccount.project_id,
});
const auth = getAuth(app);
const db = getFirestore(app);

let user;
try {
  user = await auth.getUserByEmail(email);
} catch (error) {
  if (error?.code !== 'auth/user-not-found') throw error;
  const initialPassword = process.env.SINERGIA_SUPER_INITIAL_PASSWORD || await readHiddenPassword();
  if (!initialPassword) throw new Error('La contraseña no puede estar vacía.');
  user = await auth.createUser({ email, password: initialPassword, emailVerified: false, disabled: false });
}

if (!user.passwordHash) {
  throw new Error('Firebase Admin no devolvió el hash necesario para exigir el cambio inicial de contraseña.');
}
const profileRef = db.collection('user_tech').doc(user.uid);
const profile = await profileRef.get();
if (profile.exists) {
  const existing = profile.data() ?? {};
  if (existing.email?.toLowerCase() !== email || existing.role !== 'super') {
    throw new Error('Existe un perfil incompatible para esta cuenta; no se modificó.');
  }
  console.log('El perfil super ya existe en user_tech; no se modificó.');
  process.exit(0);
}
await profileRef.create({
  uid: user.uid,
  email,
  role: 'super',
  active: true,
  forcePasswordChange: true,
  initialPasswordHash: user.passwordHash,
  name: '',
  phone: '',
  cedula: '',
  organization: '',
  notes: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

console.log('Perfil super de SinergIA Tech listo en user_tech; cambio de contraseña obligatorio.');
