// Screenshot script: serves app/ with a tiny static server, renders the site in Chromium at
// desktop and phone sizes, and writes four JPEGs into screenshots/. Prints each file's byte size.
//
//   node tools/shots.mjs
//
// Uses the Playwright already installed at /root/makefun/tools/node_modules and /usr/bin/chromium.

import { createServer } from 'node:http';
import { createReadStream, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '/root/makefun/tools/node_modules/playwright/index.mjs';

const here = fileURLToPath(new URL('..', import.meta.url));
const root = resolve(join(here, 'app'));
const outDir = resolve(join(here, 'screenshots'));
mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const file = resolve(join(root, normalize(pathname)));
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403).end('forbidden');
    return;
  }
  let size;
  try {
    size = statSync(file).size;
  } catch {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, {
    'content-type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'content-length': size,
    'cache-control': 'no-store',
  });
  createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}/`;

const shots = [
  { file: '1-overview.jpg', path: '#/overview', width: 1280, height: 800 },
  { file: '2-population.jpg', path: '#/population', width: 1280, height: 800 },
  { file: '3-region.jpg', path: '#/regions/Papua', width: 1280, height: 800 },
  { file: '4-phone.jpg', path: '#/overview', width: 390, height: 844 },
];

const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

const errors = [];

async function shoot(shot) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${shot.file}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${shot.file}: ${e.message}`));
  await page.goto(base + shot.path, { waitUntil: 'load' });
  try {
    await page.waitForFunction('window.__shotReady === true', { timeout: 15000 });
  } catch {
    errors.push(`${shot.file}: __shotReady never became true`);
  }
  // A couple of frames so webkit/blink finishes layout and the sticky header settles.
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

  const bad = await page.evaluate(() => {
    const neg = [...document.querySelectorAll('svg rect')].filter((r) => parseFloat(r.getAttribute('height')) < 0).length;
    return {
      neg,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      h1: document.querySelector('h1')?.textContent?.slice(0, 48) || '',
      svgs: document.querySelectorAll('svg.chart').length,
      cardsBottom: Math.round(document.querySelector('.grid-4')?.getBoundingClientRect().bottom || 0),
      chartTop: Math.round(document.querySelector('.chart-card')?.getBoundingClientRect().top || 0),
    };
  });
  if (bad.neg > 0) errors.push(`${shot.file}: ${bad.neg} rect(s) with negative height`);
  if (bad.overflow > 1) errors.push(`${shot.file}: horizontal overflow of ${bad.overflow}px`);
  if (!bad.h1) errors.push(`${shot.file}: no h1 rendered`);
  if (shot.file.startsWith('1-')) console.log(`  fold: cards end ${bad.cardsBottom}px, first chart at ${bad.chartTop}px (viewport ${shot.height})`);

  const target = join(outDir, shot.file);
  let quality = 84;
  for (let attempt = 0; attempt < 4; attempt++) {
    await page.screenshot({ path: target, type: 'jpeg', quality, animations: 'disabled' });
    const bytes = statSync(target).size;
    if (bytes <= 256 * 1024) break;
    quality -= 12;
  }
  await context.close();
}

for (const shot of shots) await shoot(shot);

// Smoke pass: every route must render cleanly at desktop and phone widths.
const routes = ['#/overview', '#/population', '#/economy', '#/labour', '#/society', '#/regions', '#/regions/Papua', '#/sources'];
for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  const local = [];
  page.on('pageerror', (e) => local.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') local.push(m.text()); });
  for (const r of routes) {
    local.length = 0;
    await page.goto(base + r, { waitUntil: 'load' });
    try {
      await page.waitForFunction('window.__shotReady === true', { timeout: 15000 });
    } catch {
      local.push('__shotReady timeout');
    }
    const info = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent?.trim() || '',
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      links: document.querySelectorAll('a[href^="#/"]').length,
      neg: [...document.querySelectorAll('svg rect')].filter((r) => parseFloat(r.getAttribute('height')) < 0).length,
    }));
    if (!info.h1) local.push('no h1');
    if (info.overflow > 1) local.push(`overflow ${info.overflow}px`);
    if (info.links < 1) local.push('no hash links');
    if (info.neg > 0) local.push(`${info.neg} negative-height rect(s)`);

    if (r === '#/population' && vp.width === 1280) {
      await page.fill('#prov-search', 'papua');
      const rows = await page.$$eval('#prov-body tr', (t) => t.length);
      if (rows < 1) errors.push('population search returned no rows');
      await page.click('th[data-key="name"]');
    }
    if (r === '#/sources' && vp.width === 1280) {
      const btns = await page.$$('[data-download]');
      if (btns.length < 10) errors.push(`sources: only ${btns.length} download buttons`);
      for (const b of btns) await b.click();
    }
    for (const e of local) errors.push(`smoke ${vp.width}px ${r}: ${e}`);
  }
  await ctx.close();
}
await browser.close();
server.close();

for (const shot of shots) {
  const p = join(outDir, shot.file);
  const bytes = statSync(p).size;
  console.log(`${shot.file}\t${shot.width}x${shot.height}\t${bytes} bytes\t${(bytes / 1024).toFixed(1)} KiB`);
}

if (errors.length) {
  console.error('\nBrowser errors:');
  for (const e of errors) console.error('  ' + e);
  process.exitCode = 1;
} else {
  console.log('\nNo browser errors.');
}