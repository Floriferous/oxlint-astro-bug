import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { rssSchema } from '@astrojs/rss';
import { z } from 'astro/zod';

const DEFAULT_SERVICE_ORDER = Number('99');

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      ctaLabel: z.string().default('Request a quote'),
      featured: z.boolean().default(false),
      icon: z.enum(['support', 'security', 'cloud', 'backup']),
      image: image(),
      imageAlt: z.string(),
      order: z.number().default(DEFAULT_SERVICE_ORDER),
      summary: z.string(),
      title: z.string(),
    }),
});

const authors = defineCollection({
  loader: glob({ base: './src/content/authors', pattern: '**/*.json' }),
  schema: z.object({
    company: z.string(),
    email: z.string().email(),
    name: z.string(),
    role: z.string(),
    shortBio: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    rssSchema.extend({
      author: z.string(),
      // oxlint-disable-next-line typescript-eslint/no-unsafe-assignment
      authorProfile: reference('authors'),
      cover: image(),
      coverAlt: z.string(),
      description: z.string(),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      pubDate: z.coerce.date(),
      relatedPosts: z.array(reference('blog')).default([]),
      tags: z.array(z.string()).default([]),
      title: z.string(),
      updatedDate: z.coerce.date().optional(),
    }),
});

const testimonials = defineCollection({
  loader: file('src/data/testimonials.json'),
  schema: z.object({
    company: z.string(),
    featured: z.boolean().default(false),
    id: z.string(),
    name: z.string(),
    quote: z.string(),
    role: z.string(),
  }),
});

export const collections = { authors, blog, services, testimonials };
