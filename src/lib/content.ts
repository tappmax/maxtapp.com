import { getCollection, type CollectionKey } from 'astro:content';

export async function getPublishedEntries<C extends CollectionKey>(collection: C) {
  const now = Date.now();
  const entries = await getCollection(collection, ({ data }) => (
    data.published && data.date.getTime() <= now
  ));
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function entryHref(collection: CollectionKey, id: string) {
  return `/${collection}/${id.split('/').map(encodeURIComponent).join('/')}/`;
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}
