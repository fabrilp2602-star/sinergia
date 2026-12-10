import fs from 'node:fs/promises';
import path from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const chromePath = process.env.CHROME_PATH;

export async function runLighthouse(url) {
  let chrome;
  try {
    chrome = await chromeLauncher.launch({
      ...(chromePath ? { chromePath } : {}),
      chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'],
    });
    const result = await lighthouse(url, {
      port: chrome.port,
      logLevel: 'error',
      output: 'html',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    if (!result?.lhr) throw new Error('Lighthouse no devolvió resultados.');
    return { lhr: result.lhr, html: result.report };
  } finally {
    if (chrome) await chrome.kill();
  }
}

export async function saveLighthouseArtifacts(data, outputDir) {
  await fs.mkdir(outputDir, { recursive: true });
  const htmlPath = path.join(outputDir, 'lighthouse.html');
  const jsonPath = path.join(outputDir, 'lighthouse.json');
  if (data.html) await fs.writeFile(htmlPath, data.html, 'utf8');
  await fs.writeFile(jsonPath, JSON.stringify(data.lhr, null, 2), 'utf8');
  return { htmlPath: data.html ? htmlPath : undefined, jsonPath };
}
