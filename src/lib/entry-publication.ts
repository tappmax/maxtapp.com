import { parsePublications } from './publication';

const files = import.meta.glob('../../publishing/requests/*.json', { eager: true, import: 'default' });
const requests = parsePublications(files);

export function getEntryPublication(collection: 'journal' | 'studio', slug: string) {
  return requests.find(({ entry }) => entry?.collection === collection && entry.slug === slug);
}
