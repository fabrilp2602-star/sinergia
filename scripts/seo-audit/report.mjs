import fs from 'node:fs/promises';
import path from 'node:path';
import { saveLighthouseArtifacts } from './lighthouse.mjs';

const METRICS = [
  ['performance', 'Puntuación de rendimiento', 'score'],
  ['accessibility', 'Puntuación de accesibilidad', 'score'],
  ['best-practices', 'Puntuación de buenas prácticas', 'score'],
  ['seo', 'Puntuación SEO Lighthouse', 'score'],
  ['first-contentful-paint', 'First Contentful Paint', 'displayValue'],
  ['largest-contentful-paint', 'Largest Contentful Paint', 'displayValue'],
  ['speed-index', 'Speed Index', 'displayValue'],
  ['total-blocking-time', 'Total Blocking Time', 'displayValue'],
  ['cumulative-layout-shift', 'Cumulative Layout Shift', 'displayValue'],
  ['interactive', 'Time to Interactive', 'displayValue'],
];

function score(lhr, key) {
  const value = lhr.categories?.[key]?.score;
  return Number.isFinite(value) ? Math.round(value * 100) : '';
}

function auditValue(lhr, key, property) {
  const value = lhr.audits?.[key]?.[property];
  if (property === 'score') return Number.isFinite(value) ? Math.round(value * 100) : '';
  return value ?? '';
}

function csvCell(value) {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function metricRows(lhr) {
  return METRICS.map(([id, label, property]) => {
    const category = ['performance', 'accessibility', 'best-practices', 'seo'].includes(id);
    const value = category ? score(lhr, id) : auditValue(lhr, id, property);
    const unit = category ? 'puntos / 100' : '';
    return { label, value, unit, source: 'Lighthouse', details: id };
  });
}

function failedScoredAudits(lhr) {
  const references = Object.values(lhr.categories ?? {})
    .flatMap((category) => category.auditRefs ?? [])
    .filter((reference) => (reference.weight ?? 0) > 0);
  return [...new Set(references.map((reference) => reference.id))]
    .map((id) => lhr.audits?.[id])
    .filter((audit) => audit?.score === 0);
}

function issueRows(lhr) {
  return failedScoredAudits(lhr)
    .map((audit) => ({
      label: audit.title,
      value: audit.displayValue || 'Revisar',
      unit: 'hallazgo',
      source: 'Lighthouse',
      details: audit.description?.replace(/\[[^\]]+\]\([^)]*\)/g, '').slice(0, 500) ?? audit.id,
    }));
}

function makeMarkdown({ url, startedAt, lhr, exports, screamingFrog, artifacts }) {
  const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
  const categoryTable = categories.map((key) => `| ${key} | ${score(lhr, key)}/100 |`).join('\n');
  const vitals = METRICS.filter(([id]) => !categories.includes(id)).map(([id, label, property]) => {
    const value = auditValue(lhr, id, property);
    return `| ${label} | ${value || 'Sin dato'} |`;
  }).join('\n');
  const failed = failedScoredAudits(lhr);
  const issues = failed.length
    ? failed.map((audit) => `- **${audit.title}**${audit.displayValue ? ` — ${audit.displayValue}` : ''}`).join('\n')
    : '- Lighthouse no reportó auditorías con puntuación cero.';
  const exportList = exports.length
    ? exports.map((file) => `- [${file.name}](./${encodeURIComponent(file.name)})`).join('\n')
    : '- No se generaron exportaciones CSV.';
  return `# Auditoría SEO y rendimiento\n\n` +
    `- **URL:** ${url}\n- **Fecha:** ${startedAt.toISOString()}\n` +
    `${lhr.finalDisplayedUrl && lhr.finalDisplayedUrl !== url ? `- **URL final tras redirecciones:** ${lhr.finalDisplayedUrl}\n` : ''}` +
    `- **Lighthouse:** una página, emulación ${lhr.configSettings?.formFactor ?? 'predeterminada'}, versión ${lhr.lighthouseVersion}\n` +
    `- **Screaming Frog:** ${screamingFrog.available ? 'rastreo completado' : `no disponible: ${screamingFrog.error}`}\n\n` +
    `## Puntuaciones Lighthouse\n\n| Categoría | Puntuación |\n|---|---:|\n${categoryTable}\n\n` +
    `## Métricas de carga\n\n| Métrica | Resultado |\n|---|---:|\n${vitals}\n\n` +
    `## Hallazgos Lighthouse\n\n${issues}\n\n` +
    `## Rastreo Screaming Frog\n\n` +
    `${screamingFrog.available ? 'El rastreo se ejecutó con la CLI instalada. Los CSV siguientes contienen URLs internas y filtros de errores, metadatos, encabezados, imágenes, canonicals, directivas, sitemap, datos estructurados y seguridad.' : `El rastreo no se pudo completar: ${screamingFrog.error} Consulta la [guía oficial de licencias](https://www.screamingfrog.co.uk/seo-spider/faq/#why-is-my-licence-key-saying-its-invalid) y vuelve a ejecutar el comando.`}\n\n` +
    `${screamingFrog.available ? `Exportaciones CSV: ${exports.length}\n\n${exportList}` : ''}\n\n` +
    `## Archivos de evidencia\n\n- [Reporte HTML de Lighthouse](./${artifacts.htmlName})\n- [Resultados JSON de Lighthouse](./${artifacts.jsonName})\n- [Resumen CSV](./resumen.csv)\n\n` +
    `## Alcance y lectura\n\n` +
    `Lighthouse mide una visita de laboratorio a la URL inicial; sus puntuaciones fluctúan entre ejecuciones. Screaming Frog rastrea URLs según su configuración y licencia. Google Search Console, Analytics, PageSpeed API y autenticación no se consultan automáticamente: solo se incluyen si ya están configurados en Screaming Frog.\n`;
}

export async function writeAuditReport({ url, startedAt, outputDir, lighthouse, screamingFrog }) {
  await fs.mkdir(outputDir, { recursive: true });
  const artifacts = await saveLighthouseArtifacts(lighthouse, outputDir);
  const exports = screamingFrog.exports ?? [];
  const rows = [
    { label: 'URL auditada', value: url, unit: '', source: 'Entrada', details: '' },
    { label: 'Fecha de ejecución', value: startedAt.toISOString(), unit: '', source: 'Auditoría', details: '' },
    ...metricRows(lighthouse.lhr),
    ...issueRows(lighthouse.lhr),
    { label: 'Screaming Frog completado', value: screamingFrog.available ? 'sí' : 'no', unit: '', source: 'Screaming Frog', details: screamingFrog.error ?? '' },
    { label: 'CSV Screaming Frog generados', value: exports.length, unit: 'archivos', source: 'Screaming Frog', details: exports.map((file) => file.name).join('; ') },
  ];
  const csv = ['metrica,valor,unidad,fuente,detalle', ...rows.map((row) => [row.label, row.value, row.unit, row.source, row.details].map(csvCell).join(','))].join('\r\n');
  const csvPath = path.join(outputDir, 'resumen.csv');
  const markdownPath = path.join(outputDir, 'informe.md');
  await fs.writeFile(csvPath, `\uFEFF${csv}\r\n`, 'utf8');
  await fs.writeFile(markdownPath, makeMarkdown({
    url, startedAt, lhr: lighthouse.lhr, exports, screamingFrog,
    artifacts: { htmlName: path.basename(artifacts.htmlPath ?? 'lighthouse.html'), jsonName: path.basename(artifacts.jsonPath) },
  }), 'utf8');
  return { markdown: markdownPath, csv: csvPath, lighthouseHtml: artifacts.htmlPath };
}
