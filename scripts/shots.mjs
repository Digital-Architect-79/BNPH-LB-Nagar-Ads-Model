/**
 * The screenshots CLAUDE.md asks for: Home, /emergency/, /inpatient-care/ and a doctor’s profile at 1440 and 390 wide.
 * Saves whole pages in shots/. Other pages: node scripts/shots.mjs /visit/ /about/
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { root } from './files.mjs';
import { serve } from './serve.mjs';

const paths = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/emergency/', '/inpatient-care/', '/doctors/dr-b-nikitha-reddy/'];
const sizes = [
  { name: 'desktop-1440', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: 'phone-390', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];

const folder = join(root, 'shots');
await mkdir(folder, { recursive: true });
const { server, url } = await serve();
const browser = await chromium.launch();
await Promise.all(
  sizes.map(async ({ name, ...size }) => {
    const context = await browser.newContext({ ...size, reducedMotion: 'reduce' });
    const page = await context.newPage();
    for (const path of paths) {
      await page.goto(url + path);
      await page.evaluate(async () => {
        const images = [...document.images];
        images.forEach((image) => (image.loading = 'eager'));
        await Promise.all([document.fonts.ready, ...images.map((image) => image.decode().catch(() => {}))]);
      });
      const file = `${path.replaceAll('/', ' ').trim().replaceAll(' ', '-') || 'home'}-${name}.png`;
      await page.screenshot({ path: join(folder, file), fullPage: true });
      console.log(`shots/${file}`);
    }
  }),
);
await browser.close();
server.close();
