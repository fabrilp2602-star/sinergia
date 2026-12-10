import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const DEFAULT_CLI = 'C:\\Program Files (x86)\\Screaming Frog SEO Spider\\ScreamingFrogSEOSpiderCli.exe';
const EXPORT_TABS = [
  'Internal:All',
  'Response Codes:Internal Client Error (4xx)',
  'Response Codes:Internal Server Error (5xx)',
  'Response Codes:Internal Redirection (3xx)',
  'Response Codes:External Client Error (4xx)',
  'Response Codes:External Server Error (5xx)',
  'Page Titles:Missing', 'Page Titles:Duplicate', 'Page Titles:Over X Characters',
  'Meta Description:Missing', 'Meta Description:Duplicate', 'Meta Description:Over X Characters',
  'H1:Missing', 'H1:Multiple',
  'Images:Missing Alt Text', 'Images:Missing Alt Attribute',
  'Canonicals:Missing', 'Canonicals:Multiple',
  'Directives:Noindex', 'Directives:Nofollow',
  'Sitemaps:URLs not in Sitemap', 'Structured Data:Validation Errors',
  'Security:Mixed Content', 'Security:Missing HSTS Header',
].join(',');

function findCli() {
  return process.env.SCREAMING_FROG_CLI || DEFAULT_CLI;
}

function runCli(executable, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(executable, args, { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', (chunk) => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', (chunk) => { stderr += chunk; });
    child.once('error', reject);
    child.once('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error((stderr || stdout || `Screaming Frog terminó con código ${code}`).trim()));
    });
  });
}

export async function runScreamingFrog(url, outputDir) {
  const executable = findCli();
  await fs.access(executable).catch(() => {
    throw new Error(`No se encontró la CLI en ${executable}. Define SCREAMING_FROG_CLI con la ruta correcta.`);
  });
  await fs.mkdir(outputDir, { recursive: true });
  const result = await runCli(executable, [
    '--crawl', url,
    '--headless',
    '--save-crawl',
    '--skip-empty',
    '--output-folder', outputDir,
    '--task-name', 'Auditoria SEO',
    '--export-tabs', EXPORT_TABS,
  ]);
  const files = (await fs.readdir(outputDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.csv'))
    .map((entry) => ({ name: entry.name, path: path.join(outputDir, entry.name) }));
  return { available: true, exports: files, log: `${result.stdout}\n${result.stderr}`.trim() };
}
