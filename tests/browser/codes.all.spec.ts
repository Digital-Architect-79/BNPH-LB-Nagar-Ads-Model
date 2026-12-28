/** Every WhatsApp button types its own page's code and message, whichever ad or page the visitor came from. */
import type { Page } from '@playwright/test';
import { listedDoctors } from '../../src/config/doctors.ts';
import { allPages, leadOf, type PageInfo } from '../../src/data/pages.ts';
import { expect, test, testNumber, trackedSite, typedText } from './support.ts';

test.use({ baseURL: trackedSite });

/** Every message the page's WhatsApp buttons type, without doubles. */
const typed = async (page: Page) => {
  const links = await page.locator('a[data-action="whatsapp"]').evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) expect(new URL(link).pathname).toBe(`/${testNumber}`);
  return [...new Set(links.map(typedText))].sort();
};

const withCards = ['/', '/psychiatry-services/', '/doctors/'];
/** What a page may type: its message and, on the cards of the doctors, the same with the doctor's name below. */
const expected = (info: PageInfo) => {
  const { code, text } = leadOf(info);
  const doctors = withCards.includes(info.path) ? [undefined, ...listedDoctors.map((doctor) => doctor.name)] : [info.doctor];
  return doctors.map((doctor) => `${code}: ${text}${doctor ? `\nDoctor: ${doctor}` : ''}`).sort();
};

test('every page types its own code and message', async ({ page }) => {
  for (const info of allPages) {
    await page.goto(info.path);
    expect(await typed(page), info.path).toEqual(expected(info));
  }
});

test('an ad click changes nothing, and nothing is kept in the browser', async ({ page }) => {
  for (const key of ['gclid', 'gbraid', 'wbraid']) {
    for (const path of ['/emergency/', '/visit/', '/counselling/']) {
      await page.goto(`${path}?${key}=abc`);
      expect(await typed(page), path).toEqual(expected(allPages.find((info) => info.path === path)!));
    }
  }
  expect(await page.evaluate(() => sessionStorage.length + localStorage.length)).toBe(0);
});
