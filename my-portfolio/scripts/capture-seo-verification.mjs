import { chromium } from 'playwright';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const capturasDir = path.join(__dirname, '..', 'capturas');
const baseUrl = process.env.BASE_URL ?? 'http://localhost:3000';

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function highlightHeadHtml(html) {
  return escapeHtml(html)
    .replace(
      /(&lt;meta[^&]*property="og:[^"]*"[^&]*&gt;)/g,
      '<span class="og">$1</span>',
    )
    .replace(/(&lt;meta[^&]*&gt;)/g, '<span class="meta">$1</span>')
    .replace(/(&lt;title&gt;[^&]*&lt;\/title&gt;)/g, '<span class="title">$1</span>')
    .replace(/(&lt;link[^&]*&gt;)/g, '<span class="link">$1</span>');
}

async function captureMetaTags(page) {
  await page.goto(baseUrl, { waitUntil: 'networkidle' });

  const headHtml = await page.evaluate(() => {
    const lines = [];
    for (const node of document.head.children) {
      lines.push(node.outerHTML);
    }
    return lines.join('\n');
  });

  const metaCount = await page.evaluate(() => {
    const metas = document.head.querySelectorAll('meta');
    const ogMetas = document.head.querySelectorAll('meta[property^="og:"]');
    return { total: metas.length, og: ogMetas.length };
  });

  const devtoolsHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>DevTools — Meta Tags</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #1e1e1e;
      color: #d4d4d4;
      font-family: Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      line-height: 1.6;
    }
    .toolbar {
      background: #252526;
      border-bottom: 1px solid #3c3c3c;
      padding: 8px 16px;
      display: flex;
      gap: 16px;
      align-items: center;
    }
    .tab { color: #fff; border-bottom: 2px solid #0078d4; padding-bottom: 4px; }
    .tab-muted { color: #969696; }
    .panel {
      display: grid;
      grid-template-columns: 220px 1fr;
      min-height: 700px;
    }
    .sidebar {
      background: #252526;
      border-right: 1px solid #3c3c3c;
      padding: 12px;
    }
    .tree-item { color: #9cdcfe; padding: 2px 0; }
    .tree-item.active { background: #37373d; border-radius: 3px; }
    .content { padding: 16px 20px; overflow: auto; }
    .tag { color: #808080; }
    .meta { color: #ce9178; display: block; }
    .og { color: #4ec9b0; display: block; font-weight: 600; }
    .title { color: #dcdcaa; display: block; }
    .link { color: #9cdcfe; display: block; }
    .badge {
      display: inline-block;
      background: #264f78;
      color: #9cdcfe;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
      margin-left: 8px;
    }
    .summary {
      background: #2d2d30;
      border: 1px solid #3c3c3c;
      border-radius: 6px;
      padding: 12px 16px;
      margin-bottom: 16px;
      color: #cccccc;
    }
    .summary strong { color: #4ec9b0; }
  </style>
</head>
<body>
  <div class="toolbar">
    <span class="tab">Elements</span>
    <span class="tab-muted">Console</span>
    <span class="tab-muted">Sources</span>
    <span class="tab-muted">Network</span>
    <span class="tab-muted">Lighthouse</span>
    <span style="margin-left:auto;color:#969696;">${baseUrl}</span>
  </div>
  <div class="panel">
    <div class="sidebar">
      <div class="tree-item">▼ html</div>
      <div class="tree-item active" style="padding-left:16px;">▼ head</div>
      <div class="tree-item" style="padding-left:32px;color:#ce9178;">meta (${metaCount.total})</div>
      <div class="tree-item" style="padding-left:32px;color:#4ec9b0;">og: (${metaCount.og})</div>
      <div class="tree-item" style="padding-left:16px;">▼ body</div>
    </div>
    <div class="content">
      <div class="summary">
        Verificación SEO — <strong>${metaCount.total}</strong> etiquetas &lt;meta&gt; encontradas,
        <strong>${metaCount.og}</strong> con prefijo <strong>og:</strong> (Open Graph)
      </div>
      <div class="tag">&lt;head&gt;</div>
      ${highlightHeadHtml(headHtml)}
      <div class="tag">&lt;/head&gt;</div>
    </div>
  </div>
</body>
</html>`;

  const tempFile = path.join(capturasDir, '_devtools-meta.html');
  await writeFile(tempFile, devtoolsHtml);

  await page.goto(`file://${tempFile}`);
  await page.screenshot({
    path: path.join(capturasDir, '07-meta-tags-devtools.png'),
    fullPage: true,
  });

  await rm(tempFile);
  console.log('Captured 07-meta-tags-devtools.png');
}

async function runLighthouse(formFactor, filename) {
  const chrome = await chromeLauncher.launch({
    chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
  });

  try {
    const options = {
      logLevel: 'error',
      output: 'html',
      onlyCategories: [
        'performance',
        'accessibility',
        'best-practices',
        'seo',
      ],
      port: chrome.port,
      formFactor,
      screenEmulation:
        formFactor === 'mobile'
          ? { mobile: true, width: 375, height: 667, deviceScaleFactor: 2 }
          : { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1 },
    };

    const result = await lighthouse(baseUrl, options);
    const reportHtml = result.report;
    const tempReport = path.join(capturasDir, `_lighthouse-${formFactor}.html`);
    await writeFile(tempReport, reportHtml);

    const scores = result.lhr.categories;
    console.log(
      `Lighthouse ${formFactor}:`,
      Object.entries(scores)
        .map(([k, v]) => `${k}=${Math.round(v.score * 100)}`)
        .join(', '),
    );

    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`file://${tempReport}`);
    await page.waitForTimeout(1500);

    const scoreSection = page.locator('.lh-container');
    if ((await scoreSection.count()) > 0) {
      await scoreSection.screenshot({ path: path.join(capturasDir, filename) });
    } else {
      await page.screenshot({
        path: path.join(capturasDir, filename),
        fullPage: false,
        clip: { x: 0, y: 0, width: 1280, height: 700 },
      });
    }

    await browser.close();
    await rm(tempReport);
    console.log(`Captured ${filename}`);
  } finally {
    await chrome.kill();
  }
}

await mkdir(capturasDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

await captureMetaTags(page);
await browser.close();

await runLighthouse('desktop', '08-lighthouse-desktop.png');
await runLighthouse('mobile', '09-lighthouse-mobile.png');

console.log('SEO verification captures complete.');
