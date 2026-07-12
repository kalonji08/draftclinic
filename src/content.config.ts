import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const prompts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prompts' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    description: z.string(),
    model: z.string().default('any'),
  }),
});

export const collections = { prompts };
