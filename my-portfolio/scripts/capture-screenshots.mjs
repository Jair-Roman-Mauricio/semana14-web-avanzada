import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const capturasDir = path.join(__dirname, '..', 'capturas');

const pages = [
  { url: 'http://localhost:3000', filename: '01-inicio.png' },
  { url: 'http://localhost:3000/projects', filename: '02-proyectos.png' },
  {
    url: 'http://localhost:3000/projects/ecommerce-platform',
    filename: '03-detalle-proyecto.png',
  },
  { url: 'http://localhost:3000/about', filename: '04-sobre-mi.png' },
  { url: 'http://localhost:3000/sitemap.xml', filename: '05-sitemap.xml.png' },
  { url: 'http://localhost:3000/robots.txt', filename: '06-robots.txt.png' },
];

await mkdir(capturasDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

for (const { url, filename } of pages) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: path.join(capturasDir, filename),
    fullPage: true,
  });
  console.log(`Captured ${filename}`);
}

await browser.close();
