/**
 * Reads every built file and stops the build when a wording rule is broken.
 * 1. All files, against the rules for the whole site.  2. Everything outside /care/, against the stricter Google rules.
 * 3. Pages under /care/, against the rules for Meta pages.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { allPages } from '../src/data/pages.ts';
import { addressOf, dist, filesIn } from './files.mjs';
import { readHtml } from './html.mjs';
import { everywhere, hits, insideCare, outsideCare } from './wording-rules.mjs';

/** Attributes that people see or hear. */
const SPOKEN = ['alt', 'title', 'aria-label', 'aria-description', 'aria-roledescription', 'placeholder', 'label', 'value'];
const SPOKEN_META = /^(?:description|og:(?:title|description|site_name|image:alt)|twitter:.*|author|generator|keywords|application-name)$/;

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
    const ids = elements.flatMap(({ attrs }) => [attrs.id, attrs.class, attrs['data-name']].filter(Boolean));
    return { spoken: [text, ...labels].join('\n'), hidden: [...comments, ...ids].join('\n') };
  }
  if (/\.(?:txt|xml|json|webmanifest)$/.test(name)) return { spoken: content, hidden: '' };
  // Licence notices of the libraries we use have to stay in the files. They are not our wording.
  if (/\.(?:css|js|mjs|map)$/.test(name)) return { spoken: '', hidden: content.replace(/\/\*![\s\S]*?\*\//g, '') };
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
  const care = file.startsWith('care/');
  const address = file.endsWith('.html') ? addressOf(file) : `/${file}`;
  const { spoken, hidden } = readFileText(file, content);
  const name = nameWords(file);
  const problems = [];
  const run = (rules) => {
    for (const item of rules) {
      if (item.allow?.includes(address)) continue;
      const sources = item.where === 'text' ? [spoken] : item.where === 'files' ? [name, name.replace(/[-_./]/g, ' ')] : [spoken, hidden, name];
      for (const source of sources) for (const hit of hits(item, source)) problems.push({ file, rule: item.rule, hit });
    }
  };
  run(everywhere);
  run(care ? insideCare : outsideCare);
  return problems;
}

async function main() {
  const files = await filesIn(dist);
  const pages = files.filter((file) => file.endsWith('.html'));
  if (pages.length < allPages.length) throw new Error(`Only ${pages.length} of ${allPages.length} pages in ${dist}. Build the site first.`);

  const problems = [];
  for (const file of files) {
    const readable = /\.(?:html|svg|txt|xml|json|webmanifest|css|js|mjs|map)$/.test(file);
    problems.push(...checkFile(file, readable ? await readFile(join(dist, file), 'utf8') : ''));
  }
  const care = pages.filter((file) => file.startsWith('care/')).length;
  if (problems.length) {
    console.error(`Wording: ${problems.length} problem(s)`);
    for (const { file, rule, hit } of problems) console.error(`  ${file}\n    ${rule}: …${hit}…`);
    process.exit(1);
  }
  console.log(`Wording: ${files.length} files read, ${pages.length - care} Google pages (stricter rules) and ${care} Meta-only pages. No problems.`);
}

if (import.meta.main) await main();
