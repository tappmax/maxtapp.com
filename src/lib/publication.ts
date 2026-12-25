import { z } from 'astro/zod';

export const httpsUrl = z.url({ protocol: /^https$/ });
const youtubeUrl = z.url({ protocol: /^https$/, hostname: /^(?:(?:www\.|m\.)?youtube\.com|youtu\.be)$/ });
const instagramUrl = z.url({ protocol: /^https$/, hostname: /^(?:www\.)?instagram\.com$/ });

export const socialLinks = {
  youtubeUrl: youtubeUrl.optional(),
  instagramUrl: instagramUrl.optional(),
};

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const video = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*\.(?:mp4|mov|webm)$/i);
const instagramMedia = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*\.(?:mp4|mov|jpe?g)$/i);

const publicationRequest = z.strictObject({
  releaseTag: z.string().regex(/^media-[a-z0-9][a-z0-9-]*$/),
  entry: z.strictObject({ collection: z.enum(['journal', 'studio']), slug }).optional(),
  youtube: z.strictObject({
    asset: video,
    title: z.string().trim().min(1).max(100),
    description: z.string().default(''),
    publishedUrl: youtubeUrl.optional(),
  }).optional(),
  instagram: z.strictObject({
    asset: instagramMedia,
    caption: z.string().default(''),
    publishedUrl: instagramUrl.optional(),
  }).optional(),
}).refine((request) => request.youtube || request.instagram, {
  message: 'Choose YouTube, Instagram, or both.',
});

export function parsePublications(files: Record<string, unknown>) {
  const linkedEntries = new Set<string>();
  return Object.entries(files).map(([name, data]) => {
    const result = publicationRequest.safeParse(data);
    if (!result.success) throw new Error(`${name}\n${z.prettifyError(result.error)}`);
    const { entry } = result.data;
    if (entry) {
      const key = `${entry.collection}/${entry.slug}`;
      if (linkedEntries.has(key)) throw new Error(`${name}: another request already links to ${key}`);
      linkedEntries.add(key);
    }
    return { name, ...result.data };
  });
}
