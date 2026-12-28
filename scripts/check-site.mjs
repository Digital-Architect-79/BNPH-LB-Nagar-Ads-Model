/**
 * Checks the built site against src/data/pages.ts and the rules that are not about wording:
 * addresses, titles, links, the form, pictures, trackers, the sitemap and file sizes.
 */
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { hospital } from '../src/config/facts.ts';
import { profilePath, psychiatrists } from '../src/config/doctors.ts';
import { settings } from '../src/config/settings.ts';
import { allPages, leadOf, pages, sitemapPaths } from '../src/data/pages.ts';
import { enquiryMessage, whatsappUrl } from '../src/lib/lead.ts';
import { contentPolicy, hasGoogleTag } from '../src/lib/security.ts';
import { addressOf, dist, filesIn } from './files.mjs';
import { readHtml } from './html.mjs';

const withTracking = process.env.TRACKING === 'on';
const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

const files = await filesIn(dist);
const has = new Set(files);
const read = (file) => readFile(join(dist, file), 'utf8');
const pageFiles = files.filter((file) => file.endsWith('.html'));
const parsed = new Map(await Promise.all(pageFiles.map(async (file) => [addressOf(file), { file, html: await read(file) }])));
for (const page of parsed.values()) Object.assign(page, readHtml(page.html));

const unlisted = psychiatrists.filter((doctor) => !doctor.listed).map(profilePath);
const noForm = new Set([pages.emergency, pages.privacy, pages.terms, pages.notFound].map((page) => page.path));
const GOOGLE_TAG = /googletagmanager|google-analytics\.com|gtag|dataLayer|doubleclick|id="tracking"|AW-\w+|(?<!\w)G-[A-Z0-9]{8,}/;
/** This site is for Google Ads only: no other tracker, not even in a live build. */
const OTHER_TRACKERS = /facebook\.(?:com|net)|connect\.facebook|fbevents|fbq|clarity\.ms|hotjar|tiktok|linkedin/i;

/* Pages */
const expected = allPages.map((page) => page.path);
for (const path of expected) if (!parsed.has(path)) fail(path, 'page is missing');
for (const path of parsed.keys()) if (!expected.includes(path)) fail(path, 'page is not in src/data/pages.ts');

/** The built file behind an address on this site, or undefined. */
const fileFor = (path) => [path.slice(1), `${path.slice(1)}index.html`].find((file) => has.has(file));

for (const info of allPages) {
  const page = parsed.get(info.path);
  if (!page) continue;
  const at = info.path;
  const { elements, html, text } = page;
  const all = (name) => elements.filter((element) => element.name === name);
  const meta = (name) => all('meta').find(({ attrs }) => attrs.name === name || attrs.property === name)?.attrs.content;

  /* Head */
  if (all('html')[0]?.attrs.lang !== 'en-IN') fail(at, 'the language is not set');
  if (all('title').map((title) => title.text).join() !== info.title) fail(at, 'the title differs from src/data/pages.ts');
  if (info.title.length > 60) fail(at, `the title has ${info.title.length} characters`);
  if ((meta('description') ?? '') !== info.description) fail(at, 'the description differs from src/data/pages.ts');
  const robots = all('meta').filter(({ attrs }) => /^(?:robots|googlebot|adsbot.*)$/i.test(attrs.name ?? ''));
  if (robots.map(({ attrs }) => attrs.content).join('|') !== 'noindex, follow') fail(at, 'needs one robots tag, "noindex, follow"');
  if (all('meta').some(({ attrs }) => /^refresh$/i.test(attrs['http-equiv'] ?? ''))) fail(at, 'sends visitors on to another page');
  if (meta('generator')) fail(at, 'has a generator tag');

  /* Structure */
  const headings = elements.filter(({ name }) => /^h[1-6]$/.test(name)).map(({ name, text: words }) => ({ level: Number(name[1]), words }));
  if (headings.filter(({ level }) => level === 1).length !== 1) fail(at, 'needs exactly one h1');
  let last = 0;
  for (const { level, words } of headings) {
    if (level > last + 1 && last > 0) fail(at, `heading "${words}" skips a level`);
    if (!words) fail(at, 'has an empty heading');
    last = level;
  }
  const ids = elements.map(({ attrs }) => attrs.id).filter(Boolean);
  for (const id of new Set(ids)) if (ids.filter((other) => other === id).length > 1) fail(at, `id "${id}" is used twice`);
  for (const { name, attrs } of elements) {
    for (const key of ['for', 'aria-describedby', 'aria-labelledby', 'aria-controls']) {
      for (const id of (attrs[key] ?? '').split(/\s+/).filter(Boolean)) if (!ids.includes(id)) fail(at, `${key}="${id}" on <${name}> points nowhere`);
    }
    if ('style' in attrs) fail(at, `<${name}> has an inline style`);
    for (const key of Object.keys(attrs)) if (/^on\w+/.test(key)) fail(at, `<${name}> has an inline ${key}`);
  }
  for (const { attrs, content } of all('script')) if (content?.trim() && attrs.type !== 'application/json') fail(at, 'has an inline script');
  if (all('style').length) fail(at, 'has an inline style block');
  if (page.comments.length) fail(at, `has a comment: ${page.comments[0]}`);

  /* Links */
  for (const { attrs } of all('a')) {
    const { href } = attrs;
    if (!href) {
      fail(at, 'has a link without an address');
    } else if (href.startsWith('#')) {
      if (!ids.includes(href.slice(1))) fail(at, `${href} points nowhere`);
    } else if (href.startsWith('//')) {
      fail(at, `links to another site: ${href}`);
    } else if (href.startsWith('/')) {
      const { pathname, hash } = new URL(href, 'https://site.invalid');
      const file = fileFor(pathname);
      if (!file) fail(at, `${href} does not exist`);
      if (!pathname.endsWith('/')) fail(at, `${href} needs a slash at the end`);
      if (hash && !parsed.get(pathname)?.elements.some((element) => element.attrs.id === hash.slice(1))) fail(at, `${href} points nowhere`);
      if (unlisted.includes(pathname) && pathname !== at) fail(at, `links to ${href}, which is not confirmed`);
    } else if (href.startsWith('tel:')) {
      if (![`tel:${settings.phone}`, 'tel:112'].includes(href)) fail(at, `${href} is not our number`);
    } else if (href.startsWith('mailto:')) {
      if (href !== `mailto:${hospital.email}`) fail(at, `${href} is not our email`);
    } else if (href.startsWith('https://wa.me/')) {
      const doctor = attrs['data-doctor'];
      if (doctor && !psychiatrists.some(({ name }) => name === doctor)) fail(at, `a WhatsApp link names an unknown doctor: ${doctor}`);
      const right = whatsappUrl(settings.whatsapp, enquiryMessage({ ...leadOf(info), doctor }));
      if (href !== right) fail(at, `a WhatsApp link carries the wrong number, code or text: ${decodeURIComponent(href)}`);
    } else if (!href.startsWith('https://www.google.com/maps')) {
      fail(at, `links to another site: ${href}`);
    }
    if (/^https:/.test(href ?? '') && !/\bnoopener\b/.test(attrs.rel ?? '')) fail(at, `${href} needs rel="noopener"`);
  }
  if (!all('a').some(({ attrs }) => attrs.href === `tel:${settings.phone}` && attrs['data-action'] === 'call')) fail(at, 'has no call button');
  if (all('a').some(({ attrs }) => attrs['data-action'] === 'whatsapp') !== Boolean(settings.whatsapp)) fail(at, settings.whatsapp ? 'has no WhatsApp button' : 'has a WhatsApp button, but there is no number yet');
  for (const { attrs } of all('a')) {
    const kind = attrs.href === `tel:${settings.phone}` ? 'call' : attrs.href?.startsWith('https://wa.me/') ? 'whatsapp' : undefined;
    if (attrs['data-action'] !== kind) fail(at, `${attrs.href} is counted as "${attrs['data-action']}" but should be "${kind}"`);
  }

  const body = all('body')[0]?.attrs ?? {};
  if (body['data-lead'] !== leadOf(info).code || (body['data-ref'] ?? '') !== info.code || body['data-whatsapp'] !== settings.whatsapp) fail(at, 'the form would send the wrong code or go to the wrong number');

  /* Files the page loads */
  for (const { name, attrs } of elements) {
    if (name === 'a' || name === 'form') continue;
    const loaded = [attrs.src, name === 'link' && !/canonical/.test(attrs.rel) ? attrs.href : undefined, ...[attrs.srcset, attrs.imagesrcset].flatMap((set) => (set ?? '').split(/,\s+/).map((part) => part.trim().split(/\s+/)[0]))];
    for (const address of loaded.filter(Boolean)) {
      if (!/^\/(?!\/)/.test(address)) fail(at, `<${name}> loads ${address} from elsewhere`);
      else if (!has.has(address.slice(1))) fail(at, `<${name}> loads ${address}, which does not exist`);
    }
  }

  /* Pictures */
  for (const { attrs } of all('img')) {
    if (!attrs.alt?.trim()) fail(at, `${attrs.src} has no alt text`);
    if (!Number(attrs.width) || !Number(attrs.height)) fail(at, `${attrs.src} has no width and height`);
  }
  for (const { attrs } of all('svg')) if (attrs['aria-hidden'] !== 'true' && attrs.role !== 'img') fail(at, 'has an icon that screen readers will stumble over');
  const main = all('img').filter(({ attrs }) => attrs.fetchpriority === 'high');
  const preloads = all('link').filter(({ attrs }) => attrs.rel === 'preload' && attrs.as === 'image');
  if (info.photo) {
    if (main.length !== 1 || main[0].attrs.loading === 'lazy') fail(at, 'the hero photo must load first and never lazily');
    if (preloads.length !== 1) fail(at, 'the hero photo is not preloaded');
  }

  /* Form */
  const form = all('form');
  if (form.length !== (noForm.has(at) ? 0 : 1)) fail(at, `has ${form.length} forms`);
  if (form.length) {
    const inputs = all('input').filter(({ attrs }) => attrs.type !== 'hidden');
    const names = inputs.map(({ attrs }) => attrs.id).join();
    if (names !== 'callback-name,callback-mobile,callback-consent,callback-extra') fail(at, `the form has other fields: ${names}`);
    for (const { attrs } of inputs) {
      if ('checked' in attrs || attrs.value) fail(at, `${attrs.id} is filled in already`);
      if ('name' in attrs) fail(at, `${attrs.id} has a name, so its content could end up in an address`);
      if (!all('label').some((label) => label.attrs.for === attrs.id && label.text)) fail(at, `${attrs.id} has no label`);
    }
    for (const id of ['callback-name', 'callback-mobile', 'callback-consent']) if (!inputs.some(({ attrs }) => attrs.id === id && 'required' in attrs)) fail(at, `${id} must be required`);
    const [hidden, ...more] = all('input').filter(({ attrs }) => attrs.type === 'hidden');
    if (more.length || hidden?.attrs.name !== 'text' || hidden.attrs.value !== enquiryMessage({ ...leadOf(info), doctor: info.doctor })) fail(at, 'the hidden WhatsApp text of the form is wrong');
    if (form[0].attrs.action !== `https://wa.me/${settings.whatsapp}`) fail(at, 'the form leads somewhere else than our WhatsApp');
    if (!/I agree to Bharosa Neuro Psychiatry Hospital contacting me/.test(form[0].text) || !/Privacy notice/.test(form[0].text)) fail(at, 'the consent text is missing from the form');
    if (all('select').length || all('textarea').length) fail(at, 'the form has extra fields');
    if (at === pages.child.path && !/A parent or guardian must make the request\./.test(form[0].text)) fail(at, 'the note for parents is missing from the form');
  }

  /* Trackers */
  const policy = all('meta').find(({ attrs }) => attrs['http-equiv'] === 'Content-Security-Policy')?.attrs.content;
  const googleTag = hasGoogleTag(withTracking);
  if (policy !== contentPolicy({ googleTag, googleMap: at === pages.visit.path })) fail(at, 'the content security policy differs from src/lib/security.ts');
  if (OTHER_TRACKERS.test(html)) fail(at, `has a tracker: ${OTHER_TRACKERS.exec(html)?.[0]}`);
  if (!googleTag && GOOGLE_TAG.test(html)) fail(at, `has a tracker: ${GOOGLE_TAG.exec(html)?.[0]}`);
  if (googleTag && !all('script').some(({ attrs }) => attrs.id === 'tracking')) fail(at, 'has no Google tag');
  if (/undefined|NaN|\[object/.test(text)) fail(at, 'shows a programming mistake');
}

/* Scripts and trackers in shared files */
for (const file of files.filter((name) => name.endsWith('.js'))) {
  const code = await read(file);
  if (OTHER_TRACKERS.test(code)) fail(file, `contains a tracker: ${OTHER_TRACKERS.exec(code)?.[0]}`);
  if (!withTracking && GOOGLE_TAG.test(code)) fail(file, 'contains a tracker, but this build has tracking off');
  if (/console\.\w+\(/.test(code)) fail(file, 'writes to the console');
  if (code.includes('sourceMappingURL')) fail(file, 'points to a source map');
}

/* Sitemap and robots.txt */
const sitemap = [...(await read('sitemap.xml')).matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, address]) => address.replace(settings.siteUrl, ''));
if (sitemap.join() !== sitemapPaths.join()) fail('sitemap.xml', 'does not list exactly the pages people may find');
if (sitemap.some((path) => path === pages.notFound.path || unlisted.includes(path))) fail('sitemap.xml', 'lists a page it must leave out');
// Google Ads disapproves ads whose page its robot may not open.
if (/^\s*disallow:\s*\S/im.test(await read('robots.txt'))) fail('robots.txt', 'keeps robots out, and Google’s ad check is one of them');

/* Pictures: only ours, and without the notes cameras and programs leave in them */
const allowedPhotos = /^(?:consultation-room|waiting-hall|ward|ballepu-yamini|dr-a-uday-kiran|dr-b-nikitha-reddy|dr-rahul-patley|dr-rajkumar-garkipati|prathima|rapulu-gayathri|logo-onlight|logo-ondark|favicon|apple-touch-icon)\./;
await Promise.all(
  files
    .filter((file) => /\.(?:png|jpe?g|webp|avif|gif|ico)$/.test(file))
    .map(async (file) => {
      const name = file.split('/').pop();
      if (!allowedPhotos.test(name)) return fail(file, 'is not on the list of approved pictures');
      const { exif, xmp, iptc } = await sharp(join(dist, file)).metadata();
      if (exif || xmp || iptc) fail(file, 'still carries notes from a camera or program');
    }),
);

/* Weight */
const size = async (pattern) => {
  const sizes = await Promise.all(files.filter((file) => pattern.test(file)).map(async (file) => (await stat(join(dist, file))).size));
  return Math.round(sizes.reduce((sum, bytes) => sum + bytes, 0) / 102.4) / 10;
};
const [scripts, styles] = [await size(/\.js$/), await size(/\.css$/)];
if (scripts > 30) fail('scripts', `${scripts} kB is more than 30 kB`);
if (styles > 70) fail('styles', `${styles} kB is more than 70 kB`);

if (problems.length) {
  console.error(`Site: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`Site: ${parsed.size} pages, ${sitemap.length} in the sitemap, tracking ${withTracking ? 'on' : 'off'}, scripts ${scripts} kB, styles ${styles} kB. No problems.`);
