// Screenshots for the invitation e-mail: the string of fairy lights and the calendar doors, all
// still closed (no game pictures, locks, gift seals or "today": the mail keeps the surprises;
// only door 24 keeps its star). Run from the repository root against a running
// copy of the site:  node email/capture.mjs http://localhost:8767/
// Needs Playwright (installed in the build container, not a dependency of the site; found through
// NODE_PATH, e.g. NODE_PATH=$(npm root -g)).
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] ?? 'http://localhost:8767/';
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'mail', 'img');
const browser = await chromium.launch();

// The doors: tablet layout (6 per row), snow hidden, at twice the e-mail width.
const page = await browser.newPage({ viewport: { width: 760, height: 1100 }, deviceScaleFactor: 2, locale: 'de-DE', reducedMotion: 'reduce' });
await page.goto(`${base}?tag=0`, { waitUntil: 'networkidle' });
await page.evaluate(() => { localStorage.removeItem('kiar.advent'); });
await page.reload({ waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.xmas-snow{display:none!important}' });
await page.evaluate(() => {
  document.querySelectorAll('#advent-grid .door').forEach((door) => {
    door.querySelectorAll('.door__pic, .door__gift, .door__icon, .door__note').forEach((n) => n.remove());
    door.classList.remove('door--game', 'door--locked', 'door--today', 'door--open');
  });
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
await page.locator('#advent-grid').screenshot({ path: join(out, 'doors.png') });

// The fairy lights: the same drawing as xmas-page.js, on a transparent ground, 600 wide.
const lights = await browser.newPage({ viewport: { width: 600, height: 64 }, deviceScaleFactor: 2 });
await lights.goto(base, { waitUntil: 'networkidle' });
await lights.evaluate(() => {
  const strip = document.querySelector('.xmas-lights');
  const svg = strip.querySelector('svg').cloneNode(true);
  document.documentElement.style.background = 'transparent';
  document.body.replaceChildren();
  document.body.style.cssText = 'margin:0;background:transparent';
  const holder = document.createElement('div');
  holder.className = 'xmas-lights';
  holder.style.cssText = 'position:static;width:600px;overflow:hidden';
  svg.setAttribute('width', '600');
  svg.setAttribute('viewBox', `0 0 600 ${svg.viewBox.baseVal.height}`);
  holder.append(svg);
  document.body.append(holder);
  document.querySelectorAll('.xmas-lights__bulb').forEach((b) => { b.style.animation = 'none'; });
});
await lights.locator('.xmas-lights').screenshot({ path: join(out, 'lights.png'), omitBackground: true });
await browser.close();
console.log('doors.png, lights.png');
