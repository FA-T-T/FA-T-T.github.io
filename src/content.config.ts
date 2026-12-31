import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { writingLoader } from "./lib/writing-loader";

const writingSchema = z.object({
  title: z.string(),
  description: z.string().default(""),
  deck: z.string().optional(),
  date: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  slug: z.string().optional(),
  lang: z.enum(["zh", "en"]).default("zh"),
  use_math: z.boolean().default(false),
  draft: z.boolean().default(false)
});

const blog = defineCollection({
  loader: writingLoader({ base: "./src/content/blog" }),
  schema: writingSchema
});

const notes = defineCollection({
  loader: writingLoader({ base: "./src/content/notes" }),
  schema: writingSchema
});

export const collections = { blog, notes };
