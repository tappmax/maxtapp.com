import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const httpsUrl = z.url({ protocol: /^https$/ });
const fields = {
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  date: z.coerce.date(),
  published: z.boolean().default(false),
};

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    ...fields,
    githubUrl: z.url({ protocol: /^https$/, hostname: /^github\.com$/ }).optional(),
    downloadUrl: httpsUrl.optional(),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object(fields),
});

const studio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/studio' }),
  schema: z.object({
    ...fields,
    youtubeUrl: httpsUrl.optional(),
    instagramUrl: httpsUrl.optional(),
    purchaseUrl: httpsUrl.optional(),
  }),
});

export const collections = { projects, journal, studio };
