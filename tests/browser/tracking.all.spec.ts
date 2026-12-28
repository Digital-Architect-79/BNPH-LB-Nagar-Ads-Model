/**
 * What Google and Meta get (CLAUDE.md, section 5). Runs on the build with tracking on. Google's IDs are not known yet,
 * so the test puts invented ones into the page.
 */
import type { Page, Request } from '@playwright/test';
import { contentPolicy } from '../../src/lib/security.ts';
import { addresses, expect, form, isCare, test, trackedSite } from './support.ts';

const PIXEL = '726965446828601';
const google = { ads: 'AW-000000001', labels: { whatsapp: 'LabelW', call: 'LabelC', form: 'LabelF' }, ga4: 'G-TEST000001' };

/** Serves the pages with the invented Google IDs in them. */
async function withGoogle(page: Page): Promise<void> {
  await page.route(`${trackedSite}/**`, async (route) => {
    if (route.request().resourceType() !== 'document') return route.fallback();
    const response = await route.fetch();
    const html = (await response.text())
      .replace(/(<script type="application\/json" id="tracking">)(.*?)(<\/script>)/, (_, start, ids, end) => start + JSON.stringify({ ...JSON.parse(ids), ...google }) + end)
      .replace(/(http-equiv="Content-Security-Policy" content=")[^"]*/, (all, start) => (all.includes('facebook') ? start + contentPolicy({ trackers: { google: true, meta: true }, googleMap: false }).replaceAll("'", '&#39;') : all));
    return route.fulfill({ response, body: html });
  });
}
const meta = (outside: Request[]) => outside.filter((request) => /facebook\./.test(request.url()));
const metaEvents = (outside: Request[]) => meta(outside).map((request) => new URL(request.url()).searchParams.get('ev'));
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
  await page.goto(`${trackedSite}/consultation/?fbclid=Click123`);
  await page.waitForLoadState('networkidle');

  await tap(page, 'main a[data-action="call"]');
  await expect.poll(() => metaEvents(outside)).toEqual(['Contact']);
  expect(await googleEvents(page)).toEqual([['conversion', 'AW-000000001/LabelC'], ['call_tap', 'G-TEST000001']]);

  const chat = page.waitForEvent('popup');
  await tap(page, 'main a[data-action="whatsapp"]');
  await chat;
  await expect.poll(() => metaEvents(outside)).toEqual(['Contact', 'Contact']);
  expect((await googleEvents(page)).slice(2)).toEqual([['conversion', 'AW-000000001/LabelW'], ['whatsapp_tap', 'G-TEST000001']]);

  const f = form(page);
  await f.submit.click();
  await f.fill('Zyxwv Tester', '9123456780');
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  await popup;
  await expect.poll(() => metaEvents(outside)).toEqual(['Contact', 'Contact', 'Lead']);
  expect((await googleEvents(page)).slice(4)).toEqual([['conversion', 'AW-000000001/LabelF'], ['call_back_form', 'G-TEST000001']]);

  const again = page.waitForEvent('popup');
  await f.again.click();
  await again;
  await page.waitForTimeout(300);
  expect(metaEvents(outside)).toHaveLength(3);
  expect(await googleEvents(page)).toHaveLength(6);

  // No name, number, page, condition or address in anything Google or Meta gets.
  const sent = [JSON.stringify(await googleCalls(page)), ...outside.filter((request) => !request.url().startsWith('https://wa.me/')).map((request) => `${request.url()} ${request.postData() ?? ''} ${JSON.stringify(request.headers())}`)];
  for (const text of sent) expect(decodeURIComponent(text)).not.toMatch(/Zyxwv|9123456780|91234 56780|consultation|OPD|BLN-/);
  for (const request of meta(outside)) {
    const { searchParams } = new URL(request.url());
    expect([...searchParams.keys()].sort()).toEqual(['dl', 'ev', 'fbc', 'id', 'noscript']);
    expect(searchParams.get('id')).toBe(PIXEL);
    expect(searchParams.get('dl')).toBe(`${trackedSite}/`);
    expect(searchParams.get('fbc')).toMatch(/^fb\.1\.\d+\.Click123$/);
    expect(request.headers()['referer']).toBeUndefined();
  }
});

test('a spam form, 112 and the map count nothing', async ({ page, outside }) => {
  await withGoogle(page);
  await page.goto(`${trackedSite}/`);
  await page.waitForLoadState('networkidle');
  const f = form(page);
  await f.fill();
  await page.locator('#callback-extra').evaluate((trap: HTMLInputElement) => (trap.value = 'x'));
  await f.submit.click();
  await expect(f.sent).toBeVisible();
  await tap(page, 'a[href="tel:112"]');
  const map = page.waitForEvent('popup');
  await tap(page, 'main a[href^="https://www.google.com/maps"]');
  await map;
  await page.waitForTimeout(300);
  expect(metaEvents(outside)).toEqual([]);
  expect(await googleEvents(page)).toEqual([]);
});

test('/care/ pages send nothing, and neither do pages visited after one', async ({ page, outside }) => {
  await withGoogle(page);
  for (const path of [...addresses.filter(isCare), '/doctors/', '/']) {
    await page.goto(`${trackedSite}${path}${isCare(path) ? '?fbclid=abc' : ''}`);
    await page.waitForLoadState('networkidle');
    const chat = page.waitForEvent('popup');
    await tap(page, 'main a[data-action="whatsapp"]');
    await (await chat).close();
    await page.waitForTimeout(200);
    expect(outside.filter((request) => !request.url().startsWith('https://wa.me/')).map((request) => request.url()), path).toEqual([]);
    expect(await googleCalls(page)).toEqual([]);
  }
});

test('a preview build has no tracking at all', async ({ page, outside }) => {
  await page.goto('/?gclid=abc&fbclid=def');
  await tap(page, 'main a[data-action="call"]');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
  expect(outside).toEqual([]);
  expect(await page.evaluate(() => 'dataLayer' in window)).toBe(false);
});
