/** Which code a visit gets, and that every WhatsApp button carries it together with the page's own code. */
import type { Page } from '@playwright/test';
import { allPages } from '../../src/data/pages.ts';
import { expect, test, typedText } from './support.ts';

const codes = async (page: Page) => {
  const links = await page.locator('a[data-action="whatsapp"]').evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
  expect(links.length).toBeGreaterThan(0);
  return [...new Set(links.map(typedText))];
};
const text = (source: string, ref: string) => [`${source}: Enquiry from the website${ref ? `\nRef: ${ref}` : ''}`];

test('every page without an ad click', async ({ page }) => {
  for (const info of allPages) {
    await page.goto(info.path);
    expect(await codes(page), info.path).toEqual(text(info.source ?? 'BLN-WEB', info.code));
    await page.evaluate(() => sessionStorage.clear());
  }
});

test('an ad click decides the code, and it survives a move between pages', async ({ page }) => {
  for (const key of ['gclid', 'gbraid', 'wbraid', 'fbclid']) {
    const code = key === 'fbclid' ? 'BLN-WEB-M' : 'BLN-WEB-G';
    await page.goto(`/emergency/?${key}=abc`);
    expect(await codes(page)).toEqual(text(code, 'EMG'));
    await page.goto('/visit/');
    expect(await codes(page)).toEqual(text(code, 'VIS'));
    await page.goto('/privacy/');
    expect(await codes(page)).toEqual(text(code, ''));
    await page.evaluate(() => sessionStorage.clear());
  }
});

test('a visit that starts under /care/ keeps its code on the other pages', async ({ page }) => {
  await page.goto('/care/drugs/?fbclid=abc');
  expect(await codes(page)).toEqual(text('BLN-DRG-M', 'DRG'));
  await page.goto('/doctors/');
  expect(await codes(page)).toEqual(text('BLN-DRG-M', 'DOC'));
});

test('without storage the site still works', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      get() {
        throw new Error('blocked');
      },
    });
  });
  await page.goto('/?gclid=abc');
  expect(await codes(page)).toEqual(text('BLN-WEB-G', 'HOM'));
  await page.goto('/visit/');
  expect(await codes(page)).toEqual(text('BLN-WEB', 'VIS'));
});
