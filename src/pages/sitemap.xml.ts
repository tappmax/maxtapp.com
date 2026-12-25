import type { APIContext } from 'astro';
import { entryHref, getPublishedEntries } from '../lib/content';

export async function GET({ site }: APIContext) {
  const collections = ['projects', 'journal', 'studio'] as const;
  const entries = (await Promise.all(collections.map(getPublishedEntries))).flat();
  const pages = ['/', '/projects/', '/journal/', '/about/'];
  if (entries.some(({ collection }) => collection === 'studio')) pages.push('/studio/');
  const paths = [...pages, ...entries.map(({ collection, id }) => entryHref(collection, id))];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
