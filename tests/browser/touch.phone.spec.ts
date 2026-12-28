/** Phones: the bottom bar, tap targets and the menu. */
import { addresses, expect, form, test } from './support.ts';

for (const height of [560, 664, 839]) {
  test(`the bottom bar never covers the form button on a screen ${height} px high`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height });
    for (const path of ['/', '/child-and-teen/', '/older-adults/', '/doctors/dr-b-nikitha-reddy/']) {
      await page.goto(path);
      // Moves the button up through the whole screen in steps smaller than the button, and looks at both boxes after each.
      const { covered, seen } = await page.evaluate(async () => {
        const button = document.querySelector('#call-back [type=submit]')!;
        const bar = document.querySelector<HTMLElement>('[data-sticky-bar]')!;
        const end = button.getBoundingClientRect().bottom + scrollY;
        const covered: number[] = [];
        let seen = 0;
        for (let top = Math.max(0, end - innerHeight - 100); top < end; top += 40) {
          scrollTo({ top, behavior: 'instant' });
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 20))));
          if (getComputedStyle(bar).visibility === 'hidden') continue;
          seen++;
          const [a, b] = [button.getBoundingClientRect(), bar.getBoundingClientRect()];
          if (a.bottom > b.top && a.top < b.bottom) covered.push(top);
        }
        return { covered, seen };
      });
      expect(covered, path).toEqual([]);
      expect(seen, `${path}: the bar is there the rest of the time`).toBeGreaterThan(3);
    }
  });
}

test('the bottom bar never covers the end of a page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of addresses) {
    await page.goto(path);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    const [last, bar] = await Promise.all([page.locator('footer p').last().boundingBox(), page.locator('[data-sticky-bar]').boundingBox()]);
    expect((last?.y ?? 0) + (last?.height ?? 0), path).toBeLessThanOrEqual(bar?.y ?? 0);
  }
});

test('the bottom bar steps aside while someone types', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('[data-sticky-bar]');
  const f = form(page);
  await f.name.focus();
  await expect(bar).toBeHidden();
  await f.name.blur();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(bar).toBeVisible();
});

test('everything to tap is at least 44 px', async ({ page }) => {
  for (const path of addresses) {
    await page.goto(path);
    await page.evaluate(() => document.querySelectorAll('details:not([data-menu])').forEach((details) => ((details as HTMLDetailsElement).open = true)));
    // First the page, then the open menu.
    for (const menu of [false, true]) {
      if (menu) await page.locator('[data-mobile-menu] > summary').tap();
      const { small, count } = await page.evaluate(() => {
        const small: string[] = [];
        let count = 0;
        for (const element of document.querySelectorAll<HTMLElement>('a[href], button, summary, input:not([type=hidden])')) {
          const box = element.getBoundingClientRect();
          if (!element.checkVisibility({ visibilityProperty: true }) || element.closest('.sr-only, [aria-hidden=true], [inert]')) continue;
          // The link in the consent text is lower on purpose: a tap on the words around it has to tick the box.
          if (element.closest('label')) continue;
          count++;
          // An invisible area around the element counts too.
          const area = getComputedStyle(element, '::after');
          const extra = area.position === 'absolute' && area.content !== 'none' ? { width: parseFloat(area.width), height: parseFloat(area.height) } : { width: 0, height: 0 };
          const width = Math.max(box.width, extra.width);
          const height = Math.max(box.height, extra.height);
          if (width < 43.9 || height < 43.9) small.push(`${element.tagName.toLowerCase()} "${(element.innerText || element.getAttribute('aria-label') || element.id).trim().slice(0, 40)}" ${Math.round(width)}x${Math.round(height)}`);
        }
        return { small, count };
      });
      expect(small, path).toEqual([]);
      expect(count, path).toBeGreaterThan(10);
    }
  }
});

test('buttons that lead to the form show it, without opening the keyboard', async ({ page }) => {
  await page.goto('/inpatient-care/');
  await page.getByRole('link', { name: 'Book with Dr. Reddy' }).tap();
  await expect(form(page).name).toBeInViewport();
  await expect(form(page).name).not.toBeFocused();
});

test('the phone menu opens, leads somewhere and closes', async ({ page }) => {
  await page.goto('/about/');
  const button = page.locator('[data-mobile-menu] > summary');
  const menu = page.locator('[data-mobile-menu] nav');
  const outOfReach = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('main, footer, [data-sticky-bar]')].map((part) => part.inert));
  await button.tap();
  await expect(menu).toBeVisible();
  // What is behind the menu can't be reached.
  await expect.poll(outOfReach).toEqual([true, true, true]);
  await button.tap();
  await expect(menu).toBeHidden();
  await expect.poll(outOfReach).toEqual([false, false, false]);
  await button.tap();
  await menu.getByRole('link', { name: 'Inpatient care' }).tap();
  await page.waitForURL('**/inpatient-care/');
  await expect(page.locator('[data-mobile-menu] nav')).toBeHidden();
});
