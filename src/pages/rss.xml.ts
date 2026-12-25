import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { entryHref, getPublishedEntries } from '../lib/content';

export async function GET({ site }: APIContext) {
  const entries = await getPublishedEntries('journal');
  return rss({
    title: 'Max Tapp’s journal',
    description: 'Build notes and writing by Max Tapp.',
    site: site!,
    items: entries.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: entryHref('journal', id),
    })),
  });
}
