/** Keyboard use, focus, reduced motion, the map and the 404 page, on a desktop. */
import { addresses, expect, form, test } from './support.ts';

test('every stop on the way through a page is visible and has a focus ring', async ({ page }) => {
  // Without smooth scrolling, so that each stop is measured where it ends up.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/', '/emergency/', '/doctors/', '/visit/', '/doctors/dr-rahul-patley/', '/privacy/']) {
    await page.goto(path);
    const stops: string[] = [];
    for (let step = 0; step < 140; step++) {
      await page.keyboard.press('Tab');
      const stop = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body) return null;
        // The ring may be drawn on the element, on an area over a card, or on the box a checkbox draws.
        const next = element.nextElementSibling;
        const styles = [getComputedStyle(element), getComputedStyle(element, '::after'), ...(next ? [getComputedStyle(next)] : [])];
        const ring = styles.some((style) => style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2);
        const box = element.getBoundingClientRect();
        return { name: `${element.tagName} ${element.innerText || element.getAttribute('aria-label') || element.id}`.slice(0, 60), ring, seen: box.width > 0 && box.bottom > 0 && box.top < innerHeight };
      });
      if (!stop) break;
      stops.push(stop.name);
      expect(stop, `${path}: ${stop.name}`).toMatchObject({ ring: true, seen: true });
    }
    expect(stops[0], path).toContain('Skip to the page');
    expect(stops.length, path).toBeGreaterThan(15);
    expect(stops.join('\n'), path).not.toContain('callback-extra');
  }
});

test('"Skip to the page" jumps over the header', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the Services menu works with the keyboard and closes by itself', async ({ page }) => {
  await page.goto('/');
  const summary = page.locator('header nav summary');
  const menu = page.locator('header nav details ul').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(summary).toBeFocused();
  await summary.click();
  await expect(menu).toBeVisible();
  await page.mouse.click(700, 600);
  await expect(menu).toBeHidden();
  await summary.click();
  await menu.getByRole('link').last().focus();
  await page.keyboard.press('Tab');
  await expect(menu).toBeHidden();
});

test('the open Services menu fits every desktop width', async ({ page }) => {
  await page.goto('/');
  for (const width of [1024, 1100, 1279, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.locator('header nav details').evaluate((menu: HTMLDetailsElement) => (menu.open = true));
    const box = await page.locator('header nav details ul').first().boundingBox();
    expect(box!.x, `${width} px`).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width, `${width} px`).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  }
});

test('buttons that lead to the form put the cursor in its first field', async ({ page }) => {
  await page.goto('/inpatient-care/');
  await page.getByRole('link', { name: 'Book with Dr. Reddy' }).click();
  await expect(form(page).name).toBeFocused();
  await expect(form(page).name).toBeInViewport();
  await page.goto('/emergency/');
  await page.getByRole('link', { name: 'Book with Dr. Reddy' }).click();
  await page.waitForURL('**/consultation/#call-back');
  await expect(form(page).name).toBeInViewport();
});

test('no movement for people who ask for less', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const moving = await page.evaluate(() => {
    const smooth = getComputedStyle(document.documentElement).scrollBehavior !== 'auto';
    const seconds = (value: string) => Math.max(...value.split(',').map(parseFloat));
    return smooth || [...document.querySelectorAll('*')].some((element) => seconds(getComputedStyle(element).transitionDuration) > 0 || seconds(getComputedStyle(element).animationDuration) > 0);
  });
  expect(moving).toBe(false);
});

test('Google’s map loads only after a tap', async ({ page, outside }) => {
  await page.goto('/visit/');
  await page.waitForLoadState('networkidle');
  expect(outside).toEqual([]);
  await page.getByRole('link', { name: 'Show the map here' }).click();
  await expect(page.locator('iframe')).toHaveAttribute('src', /^https:\/\/www\.google\.com\/maps\?q=.+output=embed$/);
  await expect.poll(() => outside.map((request) => new URL(request.url()).pathname)).toEqual(['/maps']);
});

test('an unknown address shows our own 404 page', async ({ page, messages }) => {
  for (const path of ['/nowhere/', '/care/', '/care/nothing/', '/doctors/dr-raj-kumar/']) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page is not here');
  }
  expect(messages.splice(0)).toHaveLength(4);
});

// In three parts that run side by side, because each page has to fall quiet first.
for (const part of [0, 1, 2]) {
  test(`no page loads anything from another site, part ${part + 1} of 3`, async ({ page, outside }) => {
    for (const path of addresses.filter((_, index) => index % 3 === part)) {
      await page.goto(path);
      await page.evaluate(() => document.querySelectorAll('img').forEach((image) => (image.loading = 'eager')));
      await page.waitForLoadState('networkidle');
      expect(outside.map((request) => request.url()), path).toEqual([]);
      expect(await page.evaluate(() => [...document.images].filter((image) => !image.naturalWidth).map((image) => image.src)), path).toEqual([]);
    }
  });
}
