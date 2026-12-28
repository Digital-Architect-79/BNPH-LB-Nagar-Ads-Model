/** The addresses search engines and ad reviewers may list. Pages under /care/ are never in it (src/data/pages.ts). */
import { settings } from '@/config/settings';
import { sitemapPaths } from '@/data/pages';

export function GET(): Response {
  const urls = sitemapPaths.map((path) => `  <url><loc>${settings.siteUrl}${path}</loc></url>`).join('\n');
  // A sitemap needs full addresses, so it is only complete once the domain is set.
  const note = settings.siteUrl ? '' : '<!-- Preview: full addresses follow once the domain is set. -->\n';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${note}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
