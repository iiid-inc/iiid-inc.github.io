import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Content model adapted from the ldqis lab-site template (MIT).
const people = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/people" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      affiliations: z.array(z.string()).default([]),
      photo: image().optional(),
      order: z.number().default(99),
      links: z
        .array(z.object({ label: z.string(), href: z.string().url() }))
        .default([]),
    }),
});

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number(),
    date: z.string().optional(),
    type: z.enum(["article", "review", "chapter", "preprint"]),
    status: z.enum(["published", "in press", "in proof", "submitted"]).default("published"),
    openAccess: z.boolean().default(false),
    doi: z.string().optional(),
    url: z.string().url().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { people, publications };
