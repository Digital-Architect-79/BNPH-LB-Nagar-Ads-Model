/** Enough HTML reading for our own build output: tags, attributes, text. Used by the checks that run after a build. */

const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '©', reg: '®', trade: '™', middot: '·', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', hellip: '…', times: '×' };

export const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (all, code) => {
    if (code[0] !== '#') return named[code] ?? all;
    return String.fromCodePoint(/^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
  });

const TOKEN =
  /<!--([\s\S]*?)-->|<!doctype[^>]*>|<(script|style)\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/\2\s*>|<\/([a-z][\w:-]*)\s*>|<([a-z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+)|</gi;
const ATTRIBUTE = /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
/** Tags that sit inside a line of text, so "100<b>%</b>" is read as "100%". Every other tag starts a new line. */
const INLINE = new Set(['a', 'abbr', 'b', 'bdi', 'em', 'i', 'mark', 'small', 'span', 'strong', 'sub', 'sup', 'u', 'wbr', 'svg', 'path', 'circle', 'line', 'rect', 'polyline', 'polygon']);

const attributes = (source) => {
  const found = {};
  for (const [, name, double, single, bare] of source.matchAll(ATTRIBUTE)) found[name.toLowerCase()] = decode(double ?? single ?? bare ?? '');
  return found;
};

/** @returns {{ elements: { name: string, attrs: Record<string, string>, text: string, content?: string }[], text: string, comments: string[] }} */
export function readHtml(html) {
  const elements = [];
  const comments = [];
  const open = [];
  let text = '';
  const add = (piece) => {
    text += piece;
    for (const element of open) element.text += piece;
  };
  const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
  for (const [, comment, raw, rawAttrs, content, closing, opening, attrs, words] of html.matchAll(TOKEN)) {
    if (comment !== undefined) comments.push(comment.trim());
    else if (raw) elements.push({ name: raw.toLowerCase(), attrs: attributes(rawAttrs), text: '', content });
    else if (words !== undefined) add(decode(words));
    else if (closing) {
      const name = closing.toLowerCase();
      if (!INLINE.has(name)) add('\n');
      const at = open.findLastIndex((element) => element.name === name);
      if (at >= 0) open.splice(at);
    } else if (opening) {
      const name = opening.toLowerCase();
      if (!INLINE.has(name)) add('\n');
      const element = { name, attrs: attributes(attrs), text: '' };
      elements.push(element);
      if (!VOID.test(name) && !attrs.trimEnd().endsWith('/')) open.push(element);
    }
  }
  const tidy = (value) => value.replace(/[^\S\n]+/g, ' ').replace(/ ?\n[\s]*/g, '\n').trim();
  for (const element of elements) element.text = tidy(element.text);
  return { elements, text: tidy(text), comments };
}
