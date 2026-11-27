import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// Works: one Markdown file per project in src/content/works/
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['tvc', 'ai', 'hybrid', 'film', 'documentary', 'branded']),
    label: z.string(),            // shown under the title, e.g. "Documentary · 2023"
    cover: z.string(),            // path inside public/
    video: z.string().optional(), // optional film file inside public/
    badge: z.string().optional(),
    alt: z.string().optional(),
    order: z.number().default(99),
    homepage: z.boolean().default(false),
  }),
});

// Services: one Markdown file per service in src/content/services/
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    order: z.number(),
    upcoming: z.boolean().default(false),
  }),
});

// Client logos for the hero marquee
const clients = defineCollection({
  loader: file('./src/content/clients.json'),
  schema: z.object({ id: z.string(), name: z.string(), logo: z.string() }),
});

export const collections = { works, services, clients };
