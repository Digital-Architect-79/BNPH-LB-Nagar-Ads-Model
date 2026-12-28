/** Which code a visit gets, and that every WhatsApp button carries it together with the page's own code. */
import type { Page } from '@playwright/test';
import { listedDoctors } from '../../src/config/doctors.ts';
import { allPages } from '../../src/data/pages.ts';
import { expect, test, testNumber, trackedSite, typedText } from './support.ts';

// The copy with a WhatsApp number: without one there are no WhatsApp buttons.
test.use({ baseURL: trackedSite });

/** Every message the page's WhatsApp buttons type, without doubles. */
const codes = async (page: Page) => {
  const links = await page.locator('a[data-action="whatsapp"]').evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) expect(new URL(link).pathname).toBe(`/${testNumber}`);
  return [...new Set(links.map(typedText))].sort();
};
const text = (source: string, ref: string, doctors: readonly (string | undefined)[] = [undefined]) =>
  doctors.map((doctor) => [`${source}: Enquiry from the website`, ...(doctor ? [`Doctor: ${doctor}`] : []), ...(ref ? [`Ref: ${ref}`] : [])].join('\n')).sort();
const pagesWithCards = ['/', '/psychiatry-services/', '/doctors/'];
const cards = [undefined, ...listedDoctors.map((doctor) => doctor.name)];

test('every page without an ad click', async ({ page }) => {
  for (const info of allPages) {
    await page.goto(info.path);
    const about = pagesWithCards.includes(info.path) ? cards : [info.doctor];
    expect((await codes(page)).filter((typed) => !about.some((doctor) => typed === text('BLN-WEB', info.code, [doctor])[0])), info.path).toEqual([]);
    if (about.length > 1) expect(await codes(page), info.path).toEqual(text('BLN-WEB', info.code, about));
  }
});

test('an ad click decides the code, and it survives a move between pages', async ({ page }) => {
  const code = 'BLN-WEB-G';
  for (const key of ['gclid', 'gbraid', 'wbraid']) {
    await page.goto(`/emergency/?${key}=abc`);
    expect(await codes(page)).toEqual(text(code, 'EMG'));
    await page.goto('/visit/');
    expect(await codes(page)).toEqual(text(code, 'VIS'));
    await page.goto('/doctors/dr-rahul-patley/');
    expect(await codes(page)).toEqual(text(code, 'DOC', ['Dr. Rahul Patley']));
    await page.goto('/privacy/');
    expect(await codes(page)).toEqual(text(code, ''));
    await page.evaluate(() => sessionStorage.clear());
  }
});

test('reading the privacy notice from the form keeps the code', async ({ page }) => {
  await page.goto('/visit/?gclid=abc');
  const tab = page.waitForEvent('popup');
  await page.locator('#call-back').getByRole('link', { name: 'Privacy notice' }).click();
  const notice = await tab;
  await notice.waitForLoadState();
  expect(await codes(notice)).toEqual(text('BLN-WEB-G', ''));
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
  expect(await codes(page)).toEqual(text('BLN-WEB-G', 'HOM', cards));
  await page.goto('/visit/');
  expect(await codes(page)).toEqual(text('BLN-WEB', 'VIS'));
});
