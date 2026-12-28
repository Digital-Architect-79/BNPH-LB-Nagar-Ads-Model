/**
 * What Google gets (CLAUDE.md, section 5). Runs on the build with tracking on. Google's IDs are not known yet,
 * so the test puts invented ones into the page, in the way src/layouts/Page.astro does.
 */
import type { Page } from '@playwright/test';
import { contentPolicy } from '../../src/lib/security.ts';
import { addresses, afterSending, expect, form, test, trackedSite } from './support.ts';

const google = { ads: 'AW-000000001', labels: { whatsapp: 'LabelW', call: 'LabelC', form: 'LabelF' }, ga4: 'G-TEST000001' };

/** Serves the pages with the invented Google IDs in them. */
async function withGoogle(page: Page): Promise<void> {
  await page.route(`${trackedSite}/**`, async (route) => {
    if (route.request().resourceType() !== 'document') return route.fallback();
    const response = await route.fetch();
    const html = (await response.text())
      .replace('<script type="module"', () => `<script type="application/json" id="tracking">${JSON.stringify(google)}</script><script type="module"`)
      .replace(/(http-equiv="Content-Security-Policy" content=")[^"]*/, (_, start) => start + contentPolicy({ googleTag: true, googleMap: false }).replaceAll("'", '&#39;'));
    return route.fulfill({ response, body: html });
  });
}
/** Everything handed to Google's tag, as plain lists. */
const googleCalls = (page: Page) => page.evaluate(() => (window.dataLayer ?? []).map((entry) => [...(entry as IArguments)].map((part) => (part instanceof Date ? 'date' : part)) as unknown[]));
const googleEvents = async (page: Page) => (await googleCalls(page)).filter(([kind]) => kind === 'event').map(([, name, data]) => [name, (data as { send_to: string }).send_to]);

/** Taps a link without following it to WhatsApp or the phone. */
const tap = (page: Page, selector: string) =>
  page
    .locator(selector)
    .filter({ visible: true })
    .first()
    .click();

test('nothing is sent when a page only loads, and Google’s tag comes after the page', async ({ page, outside }) => {
  await withGoogle(page);
  await page.goto(`${trackedSite}/?gclid=abc`);
  await expect.poll(() => outside.length).toBe(1);
  expect(outside[0]?.url()).toBe(`https://www.googletagmanager.com/gtag/js?id=${google.ads}`);
  expect(await googleCalls(page)).toEqual([
    ['consent', 'default', { ad_personalization: 'denied' }],
    ['js', 'date'],
    ['set', { allow_google_signals: false, allow_ad_personalization_signals: false }],
    ['config', google.ads, { allow_enhanced_conversions: false }],
    ['config', google.ga4],
  ]);
});

test('each tap and each valid form sends one event', async ({ page, outside }) => {
  await withGoogle(page);
  await page.goto(`${trackedSite}/consultation/?gclid=Click123`);
  await page.waitForLoadState('networkidle');

  await tap(page, 'main a[data-action="call"]');
  expect(await googleEvents(page)).toEqual([['conversion', 'AW-000000001/LabelC'], ['call_tap', 'G-TEST000001']]);

  const chat = page.waitForEvent('popup');
  await tap(page, 'main a[data-action="whatsapp"]');
  await chat;
  expect((await googleEvents(page)).slice(2)).toEqual([['conversion', 'AW-000000001/LabelW'], ['whatsapp_tap', 'G-TEST000001']]);

  const f = form(page);
  await f.submit.click();
  await f.fill('Zyxwv Tester', '9123456780');
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  await popup;
  expect((await googleEvents(page)).slice(4)).toEqual([['conversion', 'AW-000000001/LabelF'], ['call_back_form', 'G-TEST000001']]);

  await page.waitForTimeout(700);
  const again = page.waitForEvent('popup');
  await f.again.click();
  await again;
  await page.waitForTimeout(300);
  expect(await googleEvents(page)).toHaveLength(6);

  // Only Google's own script was asked for, and nothing it gets has a name, a number, a page or a lead code in it.
  const requests = outside.filter((request) => !request.url().startsWith('https://wa.me/'));
  expect(requests.map((request) => request.url())).toEqual([`https://www.googletagmanager.com/gtag/js?id=${google.ads}`]);
  const sent = [JSON.stringify(await googleCalls(page)), ...requests.map((request) => `${request.url()} ${request.postData() ?? ''} ${JSON.stringify(request.headers())}`)];
  for (const text of sent) expect(decodeURIComponent(text)).not.toMatch(/Zyxwv|9123456780|91234 56780|consultation|OPD|BLN-/);
});

test('a spam form, 112 and the map count nothing', async ({ page }) => {
  await withGoogle(page);
  await page.goto(`${trackedSite}/`);
  await page.waitForLoadState('networkidle');
  const f = form(page);
  await f.fill();
  await page.locator('#callback-extra').evaluate((trap: HTMLInputElement) => (trap.value = 'x'));
  await f.submit.click();
  await expect(f.sent).toBeVisible();
  await page.waitForTimeout(afterSending);
  await tap(page, 'a[href="tel:112"]');
  const map = page.waitForEvent('popup');
  await tap(page, 'main a[href^="https://www.google.com/maps"]');
  await map;
  await page.waitForTimeout(300);
  expect(await googleEvents(page)).toEqual([]);
});

test('every page counts, also without an ad click', async ({ page }) => {
  await withGoogle(page);
  for (const path of addresses.filter((address) => address !== '/404')) {
    await page.goto(`${trackedSite}${path}`);
    await expect.poll(async () => (await googleCalls(page)).length, path).toBe(5);
    await tap(page, 'a[data-action="call"]');
    expect(await googleEvents(page), path).toEqual([['conversion', 'AW-000000001/LabelC'], ['call_tap', 'G-TEST000001']]);
  }
});

test('a preview build has no tracking at all', async ({ page, outside }) => {
  await page.goto('/?gclid=abc');
  await tap(page, 'main a[data-action="call"]');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
  expect(outside).toEqual([]);
  expect(await page.evaluate(() => 'dataLayer' in window)).toBe(false);
});
