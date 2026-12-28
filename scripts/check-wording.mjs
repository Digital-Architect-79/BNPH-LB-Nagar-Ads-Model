/**
 * Reads every built file and stops the build when a wording rule is broken: pages, pictures' names, styles, scripts,
 * the sitemap. Every page is a landing page for Google Ads, so the same rules hold everywhere.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { allPages } from '../src/data/pages.ts';
import { addressOf, dist, filesIn } from './files.mjs';
import { readHtml } from './html.mjs';
import { hits, rules } from './wording-rules.mjs';

/** Attributes that people see or hear. */
const SPOKEN = ['alt', 'title', 'aria-label', 'aria-description', 'aria-roledescription', 'placeholder', 'label', 'value'];
const SPOKEN_META = /^(?:description|og:(?:title|description|site_name|image:alt)|twitter:.*|author|generator|keywords|application-name)$/;

/** Attributes of a drawing that hold only numbers and colours. */
const DRAWING = /^(?:d|points|transform|viewbox|xmlns.*|fill.*|stroke.*|[xyrwh]|[cr][xy]|[xy][12]|width|height|opacity|offset|stop-.*)$/;

/** Splits a file into what people see or hear, and everything else it says. */
export function readFileText(name, content) {
  if (name.endsWith('.html')) {
    const { elements, text, comments } = readHtml(content);
    const spoken = [text];
    const hidden = [...comments];
    for (const { name: tag, attrs, content: script } of elements) {
      if (script) hidden.push(script);
      for (const [key, value] of Object.entries(attrs)) {
        const seen = SPOKEN.includes(key) || (tag === 'meta' && key === 'content' && SPOKEN_META.test(attrs.name ?? attrs.property ?? ''));
        // Style classes are our own names and never reach a reader or a search engine.
        if (key !== 'class') (seen ? spoken : hidden).push(plain(value));
      }
    }
    return { spoken: spoken.join('\n'), hidden: hidden.join('\n') };
  }
  if (name.endsWith('.svg')) {
    const { elements, text, comments } = readHtml(content);
    const labels = elements.flatMap(({ attrs }) => [attrs['aria-label'], attrs.title].filter(Boolean));
    const words = elements.flatMap(({ attrs }) => Object.entries(attrs).flatMap(([key, value]) => (DRAWING.test(key) ? [] : [key, value])));
    return { spoken: [text, ...labels].join('\n'), hidden: [...comments, ...words].join('\n') };
  }
  if (/\.(?:txt|xml|json|webmanifest)$/.test(name)) return { spoken: content, hidden: '' };
  // Settings for the web server. Visitors never see them.
  if (name === '.htaccess') return { spoken: '', hidden: content };
  // Licence notices of the libraries we use have to stay in the files. They are not our wording.
  if (/\.(?:css|js|mjs|map)$/.test(name)) {
    const code = content.replace(/\/\*![\s\S]*?\*\//g, '');
    // Texts that a script or a style writes into the page.
    const quoted = [...code.matchAll(/(["'`])((?:\\.|(?!\1)[^\\])*)\1/g)].map(([, , words]) => words);
    const spoken = name.endsWith('.css') ? [...code.matchAll(/content:\s*(["'])(.*?)\1/g)].map(([, , words]) => words) : quoted.filter((words) => /\p{L}{2,} \p{L}/u.test(words) && !/[{}=<>]|\[data-/.test(words));
    return { spoken: spoken.join('\n'), hidden: code };
  }
  return { spoken: '', hidden: '' };
}

/** An address as words: "%20" and "+" become spaces. */
function plain(value) {
  if (!/^(?:https?:|mailto:|tel:|\/|\?|#)/.test(value)) return value;
  try {
    return decodeURIComponent(value.replaceAll('+', ' '));
  } catch {
    return value;
  }
}

/** File names and folders as words. The hash in a built file's name is left out. */
const nameWords = (file) => file.replace(/\.[\w-]{8}(?:_\w+)?(?=\.\w+$)/, '');

export function checkFile(file, content) {
  const address = file.endsWith('.html') ? addressOf(file) : `/${file}`;
  const { spoken, hidden } = readFileText(file, content);
  const name = nameWords(file);
  /** "rehab-room2.webp" has to be found as well, so a name is also read without its signs and without its digits. */
  const inName = (item) => [name, name.replace(/[-_./]/g, ' '), name.replace(/[-_./\d]+/g, ' ')].map((words) => hits(item, words)).find((found) => found.length) ?? [];
  const problems = [];
  for (const item of rules) {
    if (item.allow?.includes(address)) continue;
    const found = [
      ...(item.where === 'files' ? [] : hits(item, spoken)),
      ...(item.where ? [] : hits(item, hidden)),
      ...(item.where === 'text' ? [] : inName(item)),
    ];
    for (const hit of found) problems.push({ file, rule: item.rule, hit });
  }
  return problems;
}

async function main() {
  const files = await filesIn(dist);
  const pages = files.filter((file) => file.endsWith('.html'));
  if (pages.length < allPages.length) throw new Error(`Only ${pages.length} of ${allPages.length} pages in ${dist}. Build the site first.`);

  const problems = [];
  for (const file of files) {
    const readable = file === '.htaccess' || /\.(?:html|svg|txt|xml|json|webmanifest|css|js|mjs|map)$/.test(file);
    if (!readable && !/\.(?:png|jpe?g|webp|avif|woff2)$/.test(file)) problems.push({ file, rule: 'a kind of file this check can’t read', hit: file });
    problems.push(...checkFile(file, readable ? await readFile(join(dist, file), 'utf8') : ''));
  }
  if (problems.length) {
    console.error(`Wording: ${problems.length} problem(s)`);
    for (const { file, rule, hit } of problems) console.error(`  ${file}\n    ${rule}: …${hit}…`);
    process.exit(1);
  }
  console.log(`Wording: ${files.length} files read, ${pages.length} pages. No problems.`);
}

if (import.meta.main) await main();
