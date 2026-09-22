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
    // Grouping on the publications page and for the landmark cards on the home page.
    group: z.enum(["ket", "foundational", "negative", "forthcoming"]),
    statusLabel: z.string(),
    doi: z.string().optional(),
    // Explicit link buttons. A PDF button opens an article PDF; "Journal issue"
    // opens the issue table of contents, not a complete-issue download.
    buttons: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
    landmark: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { people, publications };
