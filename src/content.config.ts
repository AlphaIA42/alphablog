import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const schema = z.object({
    title: z.string(), cover: z.string().optional(), date: z.coerce.date(), lang: z.enum(['fr', 'en']),
    description: z.string().default(''), categories: z.array(z.string()).default([]), tags: z.array(z.string()).default([]),
});
const posts = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/posts' }), schema });
// traductions : src/content/translations/<langue>/<slug de l'original>.md, id = "<langue>/<slug>"
const translations = defineCollection({ loader: glob({ pattern: '*/*.md', base: './src/content/translations' }), schema });
export const collections = { posts, translations };
