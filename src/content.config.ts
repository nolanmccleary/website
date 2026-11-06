import { glob } from 'astro/loaders';
import { z } from 'zod';
import { defineCollection } from 'astro:content';

const schema = z.object({
  title: z.string(),
  date: z.coerce.date().optional(),
  description: z.string().optional(),
  draft: z.boolean().default(false),
});

const stripIndex = ({ entry }: { entry: string }) => entry.replace(/\/index\.md$/, '');

const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/posts', generateId: stripIndex }),
  schema,
});

const shitposts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/shitposts', generateId: stripIndex }),
  schema,
});

export const collections = { posts, shitposts };
