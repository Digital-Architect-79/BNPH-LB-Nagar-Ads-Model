/** Every page, at every width: no sideways scroll, nothing cut off, and no accessibility faults a program can find. */
import AxeBuilder from '@axe-core/playwright';
import { addresses, expect, test } from './support.ts';

for (const address of addresses) {
  test(`layout and accessibility of ${address}`, async ({ page }) => {
    const response = await page.goto(address);
    expect(response?.status()).toBe(address === '/404' ? 404 : 200);
    await page.evaluate(() => {
      // All pictures, so that their size is part of the test.
      document.querySelectorAll('img').forEach((image) => (image.loading = 'eager'));
      // Without the invisible tap areas around links in a sentence: they may reach beyond the text.
      const sheet = new CSSStyleSheet();
      sheet.replaceSync('.tap-text::after { content: none }');
      document.adoptedStyleSheets = [sheet];
    });

    for (const width of [360, 390, 600, 768, 1023, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      const faults = await page.evaluate(() => {
        const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const cut: string[] = [];
        for (const element of document.querySelectorAll<HTMLElement>('body *')) {
          const box = element.getBoundingClientRect();
          if (!box.width || !box.height || element.closest('.sr-only, svg, details:not([open]) > :not(summary)')) continue;
          const name = `${element.tagName.toLowerCase()} "${(element.innerText ?? '').slice(0, 40)}"`;
          if (box.right > innerWidth + 1 || box.left < -1) cut.push(`outside the screen: ${name}`);
          // Text that is wider than the box it sits in.
          if (element.scrollWidth > element.clientWidth + 1 && element.clientWidth > 0 && getComputedStyle(element).display !== 'inline' && element.innerText?.trim()) cut.push(`too wide for its box: ${name}`);
        }
        return { wide, cut };
      });
      expect(faults, `${width} px`).toEqual({ wide: 0, cut: [] });
    }

    await page.evaluate(() => (document.adoptedStyleSheets = []));
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.querySelectorAll('details:not([data-menu])').forEach((details) => ((details as HTMLDetailsElement).open = true)));
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(' | ')}`), `${width} px`).toEqual([]);
    }
  });
}
