/**
 * Loading on a mid-range phone with slow 4G: 1.6 Mbit/s, 150 ms delay, a processor four times slower.
 * One page at a time, because tests that run together slow each other down.
 */
import { devices } from '@playwright/test';
import { expect, test } from './support.ts';

const { defaultBrowserType: _, ...phone } = devices['Pixel 7'];
test.use(phone);
test.describe.configure({ mode: 'serial' });

for (const path of ['/', '/emergency/', '/inpatient-care/', '/doctors/dr-b-nikitha-reddy/', '/care/alcohol/']) {
  test(`${path} loads in under 3 seconds and does not jump`, async ({ page }) => {
    const browser = await page.context().newCDPSession(page);
    await browser.send('Network.enable');
    await browser.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await browser.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.addInitScript(() => {
      const seen = { largest: 0, shift: 0, element: '' };
      Object.assign(window, { seen });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { element?: Element })[]) {
          seen.largest = entry.startTime;
          seen.element = entry.element?.tagName ?? '';
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!entry.hadRecentInput) seen.shift += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(path, { waitUntil: 'load' });
    await page.waitForTimeout(500);
    // Scroll through the page, so that pictures that load late are part of the test.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let top = 0; top < height; top += 600) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
      await page.waitForTimeout(60);
    }
    const result = await page.evaluate(() => {
      const { seen } = window as unknown as { seen: { largest: number; shift: number; element: string } };
      const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
      const bytes = (performance.getEntriesByType('resource') as PerformanceResourceTiming[]).filter((file) => file.startTime < (navigation?.loadEventEnd ?? 0)).reduce((sum, file) => sum + file.transferSize, navigation?.transferSize ?? 0);
      return { largest: Math.round(seen.largest), element: seen.element, load: Math.round(navigation?.loadEventEnd ?? 0), shift: Number(seen.shift.toFixed(4)), kilobytes: Math.round(bytes / 1024) };
    });
    console.log(`${path} ${JSON.stringify(result)}`);
    expect(result.largest).toBeLessThan(3000);
    expect(result.load).toBeLessThan(3000);
    expect(result.shift).toBeLessThan(0.05);
  });
}
