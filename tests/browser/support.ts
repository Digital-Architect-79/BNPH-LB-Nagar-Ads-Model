import { test as base, expect, type Page, type Request } from '@playwright/test';
import { allPages } from '../../src/data/pages.ts';

export { expect };
export { testNumber, trackedSite } from '../../playwright.config.ts';

export const addresses = allPages.map((page) => page.path);

/**
 * `outside`: every request that tries to leave this computer. A stand-in answers it, so nothing real is contacted.
 * `messages`: warnings and errors in the browser's console. A test that leaves any behind fails.
 */
export const test = base.extend<{ outside: Request[]; messages: string[] }>({
  outside: [
    async ({ context }, use) => {
      const outside: Request[] = [];
      await context.route(
        (url) => url.hostname !== '127.0.0.1',
        async (route) => {
          outside.push(route.request());
          const script = route.request().resourceType() === 'script';
          await route.fulfill({
            status: 200,
            headers: { 'access-control-allow-origin': '*' },
            contentType: script ? 'text/javascript' : 'text/html',
            body: script ? '' : '<!doctype html><title>stand-in</title>',
          });
        },
      );
      await use(outside);
    },
    { auto: true },
  ],
  messages: [
    async ({ page }, use) => {
      const messages: string[] = [];
      page.on('console', (message) => {
        // Browsers write a line about every page served with status 404, so also when a test opens /404 itself.
        if (message.type() === 'info' || message.location().url.endsWith('/404')) return;
        messages.push(`${message.type()}: ${message.text()}`);
      });
      page.on('pageerror', (error) => messages.push(`error: ${error.message}`));
      await use(messages);
      expect(messages, 'console messages').toEqual([]);
    },
    { auto: true },
  ],
});

/** For 0.6 s after a sent form the page ignores taps, so a double tap presses nothing else. */
export const afterSending = 700;

/** The message inside a wa.me address. */
export const typedText = (url: string): string => new URL(url).searchParams.get('text') ?? '';

export const form = (page: Page) => ({
  name: page.getByLabel('Your name'),
  mobile: page.getByLabel('Mobile number'),
  consent: page.getByRole('checkbox'),
  submit: page.locator('#call-back').getByRole('button', { name: 'Request a call back' }),
  sent: page.getByRole('heading', { name: 'Almost done: tap Send in WhatsApp' }),
  again: page.getByRole('button', { name: 'Open WhatsApp again' }),
  async fill(name = 'Ravi Kumar', mobile = '+91 98765 43210'): Promise<void> {
    await this.name.fill(name);
    await this.mobile.fill(mobile);
    await this.consent.check();
  },
});
