import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().max(160),
    summary: z.string(),
    order: z.number(),
    published: z.coerce.date(),
    socialImage: z.string(),
    art: z.enum(['redirects', 'phone']),
    artNote: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
    decisions: z.array(
      z.object({ question: z.string(), data: z.string(), gut: z.string(), placeholder: z.boolean() }),
    ),
  }),
});

export const collections = { work };
