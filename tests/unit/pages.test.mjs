/** Compares src/data/pages.ts with the tables in CLAUDE.md, so neither can drift from the other. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { listedDoctors, profilePath, psychiatrists } from '../../src/config/doctors.ts';
import { portfolios } from '../../src/data/portfolios.ts';
import { allPages, pageAt, sitemapPaths } from '../../src/data/pages.ts';

const rulebook = readFileSync(new URL('../../CLAUDE.md', import.meta.url), 'utf8');
const rows = (heading) => {
  const section = rulebook.slice(rulebook.indexOf(heading)).split(/\n#{2,3} /)[0];
  return section
    .split('\n')
    .filter((line) => line.startsWith('|'))
    .slice(2)
    .map((line) => line.split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim().replaceAll('\\|', '|').replaceAll('`', '')));
};

test('addresses, codes, hero photos and titles match the page table', () => {
  const table = rows('### Pages');
  assert.equal(table.length, 23);
  assert.equal(allPages.length, 23);
  for (const [address, code, , photo, title] of table) {
    const path = address === '404' ? '/404' : address;
    const page = allPages.find((p) => p.path === path);
    assert.ok(page, `${path} is missing`);
    assert.equal(page.code, code === 'none' ? '' : code, path);
    assert.equal(page.photo ?? 'none', photo, path);
    assert.equal(page.title, title, path);
  }
});

test('descriptions match the description table', () => {
  const table = rows('## 9. Descriptions');
  for (const [path, description] of table) {
    if (path === 'Doctor profiles') {
      for (const doctor of psychiatrists) {
        assert.equal(pageAt(profilePath(doctor)).description, description.replace('[Name]', doctor.name).replace('[role]', doctor.role));
      }
    } else assert.equal(pageAt(path).description, description, path);
  }
  assert.equal(table.length, 17);
});

test('the sitemap leaves out the 404 page and doctors who are not confirmed', () => {
  assert.ok(!sitemapPaths.includes('/404'));
  for (const doctor of psychiatrists) assert.equal(sitemapPaths.includes(profilePath(doctor)), listedDoctors.includes(doctor));
  assert.equal(new Set(sitemapPaths).size, sitemapPaths.length);
});

test('every portfolio belongs to a doctor, and every linked doctor has one', () => {
  const slugs = psychiatrists.map((doctor) => doctor.slug);
  for (const slug of Object.keys(portfolios)) assert.ok(slugs.includes(slug), slug);
  for (const doctor of listedDoctors) assert.ok(portfolios[doctor.slug], doctor.name);
});

test('a page finds its own entry', () => {
  assert.equal(pageAt('/').code, 'HOM');
  assert.equal(pageAt('/day-care').code, 'DAY');
  assert.equal(pageAt('/404.html').code, '404');
  assert.throws(() => pageAt('/nowhere/'));
});
