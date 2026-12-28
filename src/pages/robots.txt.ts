/**
 * Nothing is blocked here. Every page says "noindex" itself, and a crawler has to be able to open a page to read that.
 */
import { settings } from '@/config/settings';

export function GET(): Response {
  const lines = ['User-agent: *', 'Allow: /'];
  if (settings.siteUrl) lines.push('', `Sitemap: ${settings.siteUrl}/sitemap.xml`);
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
