import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    contribution: z.string().optional(),
    order: z.number(),
    course: z.string().optional(),
    source: z.url(),
    tools: z.array(z.string()),
    selected: z.boolean().default(false),
    cover: image().optional(),
    tint: z.enum(['blue', 'green', 'orange', 'violet', 'rose']).default('blue')
  })
})

export const collections = { projects }
