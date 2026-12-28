/**
 * What Google gets (CLAUDE.md, section 5). The tag runs on the hospital's own address only, so these tests show the built
 * site under that address. Every request to Google is answered on this computer: nothing real is counted.
 */
import type { Page } from '@playwright/test';
import { settings } from '../../src/config/settings.ts';
import { addresses, afterSending, expect, form, test, trackedSite } from './support.ts';

const site = settings.siteUrl;
const ads = 'AW-18624322144';
const ga4 = 'G-WHCMJQLGF2';
const tag = `https://www.googletagmanager.com/gtag/js?id=${ads}`;
/** The two events of one action, as Google's tag gets them. */
const counted = (label: string, event: string) => [
  ['conversion', { send_to: `${ads}/${label}` }],
  [event, { send_to: ga4 }],
];
const call = counted('rl_PCMeQs9YdEOC04rBF', 'call_click_58886');
const whatsapp = counted('OOSPCLKN29YdEOC04rBF', 'whatsapp_click');
const callback = counted('MJFsCLWN29YdEOC04rBF', 'callback_form');

test.beforeEach(({ page }) =>
  page.route(`${site}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({ response: await route.fetch({ url: trackedSite + pathname }) });
  }),
);

/** Everything handed to Google's tag, as plain lists. */
const googleCalls = (page: Page) => page.evaluate(() => (window.dataLayer ?? []).map((entry) => [...(entry as IArguments)].map((part) => (part instanceof Date ? 'date' : part)) as unknown[]));
const googleEvents = async (page: Page) => (await googleCalls(page)).filter(([kind]) => kind === 'event').map(([, ...event]) => event);
const tagIsThere = (page: Page) => expect.poll(async () => (await googleCalls(page)).length).toBeGreaterThanOrEqual(4);

/** Taps a link without following it to WhatsApp or the phone. */
const tap = (page: Page, selector: string) =>
  page
    .locator(selector)
    .filter({ visible: true })
    .first()
    .click();

test('a visit loads the tag once and counts no action', async ({ page, outside }) => {
  await page.goto(`${site}/?gclid=abc`);
  await tagIsThere(page);
  await page.waitForLoadState('networkidle');
  expect(outside.map((request) => request.url())).toEqual([tag]);
  expect(await googleCalls(page)).toEqual([
    // First of all, or Google's tag sends its first requests without it.
    ['set', { allow_google_signals: false, allow_ad_personalization_signals: false }],
    ['js', 'date'],
    ['config', ads, { allow_enhanced_conversions: false, allow_ad_personalization_signals: false }],
    ['config', ga4, { allow_google_signals: false, allow_ad_personalization_signals: false }],
  ]);
});

test('each tap and each valid form counts once', async ({ page, outside }) => {
  await page.goto(`${site}/consultation/?gclid=Click123`);
  await tagIsThere(page);

  await tap(page, 'main a[data-action="call"]');
  expect(await googleEvents(page)).toEqual(call);

  const chat = page.waitForEvent('popup');
  await tap(page, 'main a[data-action="whatsapp"]');
  await chat;
  expect((await googleEvents(page)).slice(2)).toEqual(whatsapp);

  const f = form(page);
  await f.submit.click();
  await f.fill('Zyxwv Tester', '9123456780');
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  await popup;
  expect((await googleEvents(page)).slice(4)).toEqual(callback);

  await page.waitForTimeout(afterSending);
  const again = page.waitForEvent('popup');
  await f.again.click();
  await again;
  await page.waitForTimeout(300);
  expect(await googleEvents(page)).toHaveLength(6);

  // Only Google's own script was asked for, and nothing it gets has a name, a number, a page or a lead code in it.
  const requests = outside.filter((request) => !request.url().startsWith('https://wa.me/'));
  expect(requests.map((request) => request.url())).toEqual([tag]);
  const sent = [JSON.stringify(await googleCalls(page)), ...requests.map((request) => `${request.url()} ${request.postData() ?? ''} ${JSON.stringify(request.headers())}`)];
  for (const text of sent) expect(decodeURIComponent(text)).not.toMatch(/Zyxwv|9123456780|91234 56780|consultation|OPD|BLN-/);
});

test('each phone number has its own label, and an unknown one counts nothing', async ({ page }) => {
  await page.goto(`${site}/`);
  await tagIsThere(page);
  const button = page.locator('main a[data-action="call"]').filter({ visible: true }).first();
  const callOn = async (number: string) => {
    await button.evaluate((link: HTMLAnchorElement, href) => (link.href = href), `tel:${number}`);
    await button.click();
  };
  await callOn('+919505058887');
  await callOn('+919999999999');
  expect(await googleEvents(page)).toEqual(counted('fOMQCMqQs9YdEOC04rBF', 'call_click_58887'));
});

test('a spam form, 112, the map and the menu count nothing', async ({ page }) => {
  await page.goto(`${site}/`);
  await tagIsThere(page);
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
  for (const path of addresses.filter((address) => address !== '/404')) {
    await page.goto(`${site}${path}`);
    await expect.poll(async () => (await googleCalls(page)).length, path).toBe(4);
    await tap(page, 'a[data-action="call"]');
    expect(await googleEvents(page), path).toEqual(call);
  }
});

test('on any other address the tag does not run', async ({ page, outside }) => {
  await page.goto(`${trackedSite}/?gclid=abc`);
  await tap(page, 'main a[data-action="call"]');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
  expect(outside).toEqual([]);
  expect(await page.evaluate(() => 'dataLayer' in window)).toBe(false);
});
