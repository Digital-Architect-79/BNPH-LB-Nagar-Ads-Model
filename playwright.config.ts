import { defineConfig, devices } from '@playwright/test';

/** The site as previews have it, and a second build with tracking and a WhatsApp number (made by tests/browser/setup.ts). */
const site = 'http://127.0.0.1:4390';
export const trackedSite = 'http://127.0.0.1:4391';
export const testNumber = '919999999999';

const phones = /\.phone\.spec\.ts$/;
const everywhere = /\.all\.spec\.ts$/;
const once = /\/[\w-]+\.spec\.ts$/;

export default defineConfig({
  testDir: 'tests/browser',
  globalSetup: './tests/browser/setup.ts',
  outputDir: 'test-results',
  fullyParallel: true,
  workers: 5,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list', { printSteps: false }]],
  timeout: 30_000,
  use: { baseURL: site, screenshot: 'only-on-failure' },
  webServer: [
    { command: 'node scripts/serve.mjs 4390 dist', url: site, reuseExistingServer: false },
    { command: 'node scripts/serve.mjs 4391 dist-tracking', port: 4391, reuseExistingServer: false },
  ],
  projects: [
    // name.spec.ts runs once, name.phone.spec.ts on both phones, name.all.spec.ts on both phones and a desktop.
    { name: 'android-chrome', use: { ...devices['Pixel 7'] }, testMatch: [phones, everywhere] },
    { name: 'iphone-safari', use: { ...devices['iPhone 14'] }, testMatch: [phones, everywhere] },
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } }, testMatch: [everywhere, once] },
  ],
});
