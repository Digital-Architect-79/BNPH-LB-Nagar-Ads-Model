/** The call-back form (CLAUDE.md, section 4). */
import { settings } from '../../src/config/settings.ts';
import { afterSending, expect, form, test, testNumber, trackedSite, typedText } from './support.ts';

const message = (code: string, ref: string, name = 'Ravi Kumar', mobile = '98765 43210') =>
  `${code}: Call-back request from the website\nName: ${name}\nMobile: ${mobile}\nPlease call me back.\nRef: ${ref}`;

test('a valid request opens WhatsApp with the right text', async ({ page }) => {
  await page.goto('/');
  const f = form(page);
  await expect(f.consent).not.toBeChecked();
  await f.fill();
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  expect(typedText((await popup).url())).toBe(message('BLN-WEB-G', 'HOM'));
  await expect(f.sent).toBeVisible();
  await expect(f.sent).toBeFocused();
  await expect(f.submit).toBeHidden();
});

test('with a WhatsApp number, the request goes to it', async ({ page }) => {
  await page.goto(`${trackedSite}/visit/`);
  const f = form(page);
  await f.fill();
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  const url = (await popup).url();
  expect(new URL(url).pathname).toBe(`/${testNumber}`);
  expect(typedText(url)).toBe(message('BLN-WEB-G', 'VIS'));
});

test('without a WhatsApp number, calling is the only button', async ({ page }) => {
  test.skip(Boolean(settings.whatsapp), 'There is a number.');
  for (const path of ['/', '/doctors/', '/emergency/', '/404']) {
    await page.goto(path);
    expect(await page.locator('a[href*="wa.me"], a[data-action="whatsapp"]').count(), path).toBe(0);
    expect(await page.locator('main a[data-action="call"]').count(), path).toBeGreaterThan(0);
  }
});

test('with pop-ups blocked, WhatsApp opens in the same tab', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null;
  });
  await page.goto('/older-adults/');
  const f = form(page);
  await f.fill('Sita', '09876543210');
  await f.submit.click();
  await page.waitForURL(/^https:\/\/wa\.me\//);
  expect(typedText(page.url())).toBe(message('BLN-ELDER-G', 'OLD', 'Sita'));
});

test('"Open WhatsApp again" opens the same request', async ({ page }) => {
  await page.goto('/consultation/?gclid=test');
  const f = form(page);
  await f.fill();
  const first = page.waitForEvent('popup');
  await f.submit.click();
  const url = (await first).url();
  // Right after sending, taps are ignored for a moment.
  await page.waitForTimeout(700);
  const second = page.waitForEvent('popup');
  await f.again.click();
  expect((await second).url()).toBe(url);
  expect(typedText(url)).toBe(message('BLN-CONS-G', 'OPD'));
});

test('an empty form shows an error next to each field and moves to the first', async ({ page, context }) => {
  await page.goto('/counselling/');
  const f = form(page);
  await f.submit.click();
  for (const [field, text] of [
    [f.name, 'Enter your name'],
    [f.mobile, 'Enter a 10-digit mobile number'],
    [f.consent, 'Tick the box so we can contact you'],
  ] as const) {
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(text);
    await expect(page.getByText(text)).toBeVisible();
  }
  await expect(f.name).toBeFocused();
  expect(context.pages()).toHaveLength(1);

  await f.name.fill('Ravi');
  await expect(page.getByText('Enter your name')).toBeHidden();
  await expect(f.name).toHaveAttribute('aria-invalid', 'false');
  await f.submit.click();
  await expect(f.mobile).toBeFocused();
  await f.mobile.fill('12345');
  await f.submit.click();
  await expect(page.getByText('Enter a 10-digit mobile number')).toBeVisible();
  await f.mobile.fill('98765 43210');
  await f.submit.click();
  await expect(f.consent).toBeFocused();
  await expect(f.sent).toBeHidden();
  expect(context.pages()).toHaveLength(1);
});

test('a filled spam trap shows the sent state and opens nothing', async ({ page, context, outside }) => {
  await page.goto('/');
  const f = form(page);
  await f.fill();
  await page.locator('#callback-extra').evaluate((trap: HTMLInputElement) => (trap.value = 'http://spam.example'));
  await f.submit.click();
  await expect(f.sent).toBeVisible();
  await page.waitForTimeout(700);
  await f.again.click();
  await page.waitForTimeout(300);
  expect(context.pages()).toHaveLength(1);
  expect(outside).toEqual([]);
});

test('Enter in a field sends the form', async ({ page }) => {
  await page.goto('/doctors/dr-rahul-patley/');
  const f = form(page);
  await f.fill();
  const popup = page.waitForEvent('popup');
  await f.mobile.press('Enter');
  expect(typedText((await popup).url())).toBe(message('BLN-WEB-G', 'DOC'));
});

test('the name and number go to WhatsApp and nowhere else', async ({ page, context }) => {
  const addresses: string[] = [];
  context.on('request', (request) => addresses.push(`${request.url()} ${request.postData() ?? ''} ${JSON.stringify(request.headers())}`));
  await page.goto('/?gclid=test');
  const f = form(page);
  await f.fill('Zyxwv Tester', '9123456780');
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  await popup;
  await page.waitForTimeout(afterSending);
  await page.getByRole('link', { name: 'Doctors' }).first().evaluate((link: HTMLAnchorElement) => link.click());
  await page.waitForURL('**/doctors/');
  const kept = await page.evaluate(() => JSON.stringify([{ ...sessionStorage }, { ...localStorage }, document.cookie, location.href, document.referrer]));
  const elsewhere = [...addresses.filter((address) => !address.startsWith('https://wa.me/')), kept].map((text) => decodeURIComponent(text.replace(/%(?![\da-f]{2})/gi, '%25')));
  for (const text of elsewhere) expect(text).not.toMatch(/Zyxwv|91234\s?56780/);
  expect(addresses.filter((address) => address.startsWith('https://wa.me/'))).toHaveLength(1);
});

test('names in Telugu and odd characters arrive as typed', async ({ page }) => {
  await page.goto('/visit/');
  const f = form(page);
  await f.fill('రవి కుమార్ & "Sons" #1?', '98765-43210');
  const popup = page.waitForEvent('popup');
  await f.submit.click();
  expect(typedText((await popup).url())).toBe(message('BLN-WEB-G', 'VIS', 'రవి కుమార్ & "Sons" #1?'));
});

test('a double tap on the button opens WhatsApp once and nothing else', async ({ page, context }) => {
  await page.goto('/doctors/');
  const f = form(page);
  await f.fill();
  await f.submit.dblclick();
  await expect(f.sent).toBeVisible();
  await page.waitForTimeout(500);
  expect(context.pages()).toHaveLength(2);
  expect(new URL(page.url()).pathname).toBe('/doctors/');
});

test('a browser that throws on a new tab still gets to WhatsApp', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => {
      throw new Error('blocked');
    };
  });
  await page.goto('/about/');
  const f = form(page);
  await f.fill();
  await f.submit.click();
  await page.waitForURL(/^https:\/\/wa\.me\//);
  expect(typedText(page.url())).toBe(message('BLN-WEB-G', 'ABT'));
});
