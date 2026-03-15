import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['project', 'post', 'update']),
    description: z.string(),
    link: z.string().url().optional(),
  }),
});

export const collections = { posts };
