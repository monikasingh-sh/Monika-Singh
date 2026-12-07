import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const metric = z.object({
  value: z.string(),
  label: z.string(),
});

/**
 * Case studies: one Markdown file per story in src/content/case-studies.
 * Body should use `## Challenge`, `## Approach`, `## Outcome` headings.
 */
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
    company: z.string(),
    role: z.string(),
    period: z.string().optional(),
    metrics: z.array(metric).max(4).default([]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().int(),
  }),
});

/**
 * Experience: one Markdown file per role in src/content/experience.
 * `end` is a date or the string "present". The body is optional extra detail.
 */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    location: z.string(),
    remote: z.boolean().default(false),
    start: z.coerce.date(),
    end: z.union([z.literal('present'), z.coerce.date()]),
    highlights: z.array(z.string()).min(2).max(4),
    order: z.number().int(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
  experience,
};
