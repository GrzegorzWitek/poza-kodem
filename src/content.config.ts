import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(['pl', 'en']).default('pl'),
    translationKey: z.string().optional(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const recommendations = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/recommendations' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['book', 'article', 'post', 'talk', 'event']),
    url: z.string().url(),
    authorOrSource: z.string().optional(),
    lang: z.enum(['pl', 'en']).default('pl'),
    addedDate: z.coerce.date(),
    takeaway: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts, recommendations };
