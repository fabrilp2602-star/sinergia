import fs from 'node:fs/promises';
import path from 'node:path';

// Credentials remain in the environment; the state file is never committed.
const dataDir = path.resolve(process.env.SOCIAL_DATA_DIR || '.data/social-publisher');
const queueFile = path.join(dataDir, 'queue.json');
const stateFile = path.join(dataDir, 'state.json');
const lockDir = path.join(dataDir, 'publisher.lock');
const MIN_INTERVAL_MS = 24 * 60 * 60 * 1000;

async function readJson(file, fallback) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return fallback; throw error; }
}

async function saveState(state) {
  const temp = `${stateFile}.${process.pid}.tmp`;
  await fs.writeFile(temp, JSON.stringify(state, null, 2), { mode: 0o600 });
  await fs.rename(temp, stateFile);
}

async function main() {
  await fs.mkdir(dataDir, { recursive: true });
  try { await fs.mkdir(lockDir); }
  catch (error) {
    if (error.code === 'EEXIST') throw new Error('El publicador está bloqueado. Revisa si quedó otra ejecución activa.');
    throw error;
  }
  try {
    const state = await readJson(stateFile, { posts: [] });
    if (!Array.isArray(state.posts)) throw new Error('Estado inválido; no se publicará.');
    if (state.posts.some((post) => post.status === 'sending' || post.status === 'unknown')) {
      throw new Error('Hay un envío de resultado desconocido. Comprueba Meta antes de reactivar la cola.');
    }
    const lastPost = state.posts.filter((post) => post.status === 'published').at(-1);
    if (lastPost && Date.now() - Date.parse(lastPost.at) < MIN_INTERVAL_MS) {
      console.log('Se respeta el intervalo mínimo de 24 horas.'); return;
    }
    const queue = await readJson(queueFile, []);
    if (!Array.isArray(queue)) throw new Error('La cola debe ser una lista JSON.');
    const item = queue.find((post) => post?.id && post?.message && !state.posts.some((entry) => entry.id === post.id));
    if (!item) { console.log('No hay publicaciones pendientes.'); return; }
    const pageId = process.env.META_PAGE_ID;
    const token = process.env.META_PAGE_ACCESS_TOKEN;
    const version = process.env.META_GRAPH_VERSION;
    if (!pageId || !/^\d+$/.test(pageId) || !token || !/^v\d+\.\d+$/.test(version || '')) {
      throw new Error('Configura META_PAGE_ID, META_PAGE_ACCESS_TOKEN y META_GRAPH_VERSION en el entorno.');
    }
    if (process.argv.includes('--dry-run')) {
      console.log(`Siguiente publicación: ${item.id}\n${item.message}`); return;
    }
    const entry = { id: item.id, status: 'sending', at: new Date().toISOString() };
    state.posts.push(entry);
    await saveState(state);
    let response;
    try {
      response = await fetch(`https://graph.facebook.com/${version}/${pageId}/feed`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ message: item.message, access_token: token }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (!response.ok || !result.id) {
        entry.status = 'unknown';
        entry.errorCode = result.error?.code ?? response.status;
        await saveState(state);
        throw new Error(`Meta rechazó o no confirmó el envío (código ${entry.errorCode}). Cola detenida.`);
      }
      entry.status = 'published';
      entry.postId = result.id;
      entry.at = new Date().toISOString();
      await saveState(state);
      console.log(`Publicación confirmada: ${result.id}`);
    } catch (error) {
      if (entry.status === 'sending') { entry.status = 'unknown'; await saveState(state); }
      throw error;
    }
  } finally {
    await fs.rmdir(lockDir);
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
