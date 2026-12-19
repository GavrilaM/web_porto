import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
const media = z.object({
  src: z.string().regex(/^\/(?!\/)/),
  alt: z.string().min(1),
  caption: z.string().optional(),
  height: z.number().int().positive().optional(),
  responsive: z.boolean().default(false),
  portrait: z.boolean().optional(),
  contain: z.boolean().optional(),
})
const fields = z.object({
  title: z.string().min(1),
  shortTitle: z.string().min(1).optional(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  shortDescription: z.string().min(1),
  category: z.string().min(1),
  caption: z.string().optional(),
  planning: z
    .object({
      title: z.string(),
      decision: z.string(),
      anchor: z.string().regex(/^[a-z0-9-]+$/),
    })
    .optional(),
  related: z.object({ slug: z.string(), note: z.string() }).optional(),
  tags: z.array(z.string()).default([]),
  year: z.number().int().optional(),
  role: z.string().optional(),
  team: z.string().optional(),
  event: z.string().optional(),
  branch: z.string().optional(),
  openingPrint: z.boolean().default(false),
  status: z.string().optional(),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  cover: media.optional(),
  gallery: z.array(media).default([]),
  video: z
    .object({ src: z.string(), captions: z.string(), lang: z.string().default('en') })
    .optional(),
  repository: z.url({ protocol: /^https$/ }).optional(),
  liveUrl: z.url({ protocol: /^https$/ }).optional(),
  draft: z.boolean().default(true),
})
export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: fields.extend({ demo: z.literal(false) }),
  }),
  examples: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/demo/projects' }),
    schema: fields.extend({ demo: z.literal(true) }),
  }),
}
