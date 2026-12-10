import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { runLighthouse } from './seo-audit/lighthouse.mjs';
import { runScreamingFrog } from './seo-audit/screaming-frog.mjs';
import { writeAuditReport } from './seo-audit/report.mjs';

function readArg(name) {
  const prefix = `--${name}=`;
  const index = process.argv.findIndex((arg) => arg === `--${name}` || arg.startsWith(prefix));
  if (index < 0) return undefined;
  const arg = process.argv[index];
  return arg.startsWith(prefix) ? arg.slice(prefix.length) : process.argv[index + 1];
}

async function askForUrl() {
  const terminal = readline.createInterface({ input: stdin, output: stdout });
  try {
    return await terminal.question('Pega la URL que quieres auditar: ');
  } finally {
    terminal.close();
  }
}

function normalizeUrl(input) {
  const value = input.trim();
  const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Usa una URL http o https.');
  return url;
}

export async function main() {
  const input = readArg('url') ?? process.argv.slice(2).find((arg) => !arg.startsWith('--')) ?? await askForUrl();
  let url;
  try {
    url = normalizeUrl(input);
  } catch {
    throw new Error('La URL no parece válida. Ejemplo: https://midominio.com');
  }

  const outputRoot = path.resolve(readArg('output') ?? 'reportes-seo');
  const startedAt = new Date();
  const stamp = startedAt.toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const safeHost = url.hostname.replace(/[^a-z\d.-]/gi, '-');
  const outputDir = path.join(outputRoot, `${safeHost}-${stamp}`);
  console.log(`\nAuditoría SEO: ${url.href}`);
  console.log('1/3 Lighthouse: ejecutando análisis en Chrome…');
  const lighthouse = await runLighthouse(url.href);

  console.log('2/3 Screaming Frog: iniciando rastreo completo…');
  let screamingFrog;
  try {
    screamingFrog = await runScreamingFrog(url.href, outputDir);
  } catch (error) {
    const licenceInvalid = /licence status:\s*invalid|licencia no v[aá]lida/i.test(error.message);
    const message = licenceInvalid
      ? 'Screaming Frog informa que la licencia es inválida. Revisa Licence > Enter Licence Key en la aplicación.'
      : error.message.split(/\r?\n/).filter(Boolean).slice(-3).join(' ').slice(0, 700);
    screamingFrog = { available: false, error: message, exports: [] };
    console.error(`Screaming Frog no terminó correctamente: ${message}`);
  }

  console.log('3/3 Guardando informes…');
  const files = await writeAuditReport({ url: url.href, startedAt, outputDir, lighthouse, screamingFrog });
  console.log(`\nInforme Markdown: ${files.markdown}`);
  console.log(`Resumen CSV:      ${files.csv}`);
  if (files.lighthouseHtml) console.log(`Lighthouse HTML:  ${files.lighthouseHtml}`);
  if (screamingFrog.exports.length) console.log(`CSV Screaming Frog: ${screamingFrog.exports.length} exportaciones en ${outputDir}`);
  if (!screamingFrog.available) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((error) => {
    console.error(`\nNo se pudo completar la auditoría: ${error.message}`);
    process.exitCode = 1;
  });
}
