import { defineCollection, z } from "astro:content";

/**
 * PROJECTS: one Markdown/MDX file per project in src/content/projects/.
 * Copy _template.md to add a new one. The frontmatter below is validated
 * at build time, so a typo fails loudly instead of silently breaking.
 *
 * If a file has a BODY (below the frontmatter), it becomes a full case
 * study at /projects/<filename>/. No body = listed under "More work".
 */
const glanceSchema = z.object({
  problem: z.string(),
  role: z.string(),
  outcome: z.string(),
});

const projectFr = z.object({
  description: z.string(),
  outcome: z.string().optional(),
  role: z.string().optional(),
  year: z.string().optional(),
  imageAlt: z.string().optional(),
  scope: z.string().optional(),
  team: z.string().optional(),
  relationship: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  glance: glanceSchema.optional(),
});

const projects = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One-line blurb shown on cards and used as the case study's meta description.
      description: z.string(),
      // Title tag for the case-study page (falls back to `title`).
      seoTitle: z.string().optional(),
      // Technologies, most important first. Cards show the first few.
      tech: z.array(z.string()).default([]),
      // Path is relative to the markdown file, e.g. ../../assets/featured/x.webp
      image: image().optional(),
      // Describes the screenshot for screen readers and image search.
      imageAlt: z.string().optional(),
      // "fill": a composed visual that fills its frame (e.g. phones on a
      // brand background). "screenshot": a page capture, shown framed.
      imageStyle: z.enum(["fill", "screenshot"]).default("screenshot"),
      // Live URL (optional). Remove it once a site goes offline.
      link: z.string().url().optional(),
      // Source repo (optional).
      repo: z.string().url().optional(),
      // Show on the homepage's "Selected work".
      featured: z.boolean().default(false),
      // "active" shows on the Work page; "archived" drops to "Earlier projects".
      status: z.enum(["active", "archived"]).default("active"),
      // Where the product stands today; shown as a label.
      stage: z.enum(["live", "in-development", "prototype", "offline"]).default("live"),
      // Lower numbers appear first.
      order: z.number().default(0),
      role: z.string().optional(),
      year: z.string().optional(),
      client: z.string().optional(),
      // Headline result, one line. Only facts you can back up.
      outcome: z.string().optional(),
      // Short context line, e.g. "4 brands · team-built".
      scope: z.string().optional(),
      // Team context: who else worked on it (be precise about your part).
      team: z.string().optional(),
      // How you relate to the product, shown as a label:
      // e.g. "I lead development" · "My product, built solo" · "Built at a previous employer".
      relationship: z.string().optional(),
      // 2–4 bullets for the homepage: what you personally delivered.
      highlights: z.array(z.string()).default([]),
      // Service page slugs this case study supports (shown at the end).
      relatedServices: z.array(z.string()).default([]),
      // Case-study summary panel. Only restate facts from the case study body.
      glance: glanceSchema.optional(),
      // French card fields (shown on /fr pages; falls back to English).
      fr: projectFr.optional(),
    }),
});

/**
 * FRENCH CASE STUDIES: src/content/projects-fr/<slug>.md(x), where <slug>
 * matches a file in projects/. The body becomes /fr/projects/<slug>/.
 */
const projectsFr = defineCollection({
  type: "content",
  schema: z.object({
    seoTitle: z.string(),
    description: z.string(),
  }),
});

/** TESTIMONIALS: one YAML file per review in src/content/testimonials/. Real, verbatim quotes only. */
const testimonials = defineCollection({
  type: "data",
  schema: z.object({
    quote: z.string(),
    // A phrase from the quote to emphasise (must appear verbatim in `quote`).
    highlight: z.string().optional(),
    name: z.string(),
    // Project context, e.g. "Bug fix engagement".
    role: z.string(),
    company: z.string().optional(),
    // Verified star rating, if the platform shows one.
    rating: z.number().min(1).max(5).optional(),
    // Where the review can be checked.
    source: z.string().default("Upwork"),
    sourceUrl: z.string().url().optional(),
    date: z.string().optional(),
    order: z.number().default(0),
    // Shown on the homepage; the rest still appear where all reviews are listed.
    featured: z.boolean().default(true),
  }),
});

/**
 * INSIGHTS: articles in src/content/insights/. New files default to
 * `draft: true`: drafts are visible in `npm run dev` but never built for
 * production. Set `draft: false` and a `publishedAt` date to publish.
 */
const insights = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(["Engineering", "E-commerce", "Agencies", "Founders", "Leadership"]),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    // Service page slugs and case-study slugs to link at the end.
    relatedServices: z.array(z.string()).default([]),
    relatedCaseStudies: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, "projects-fr": projectsFr, testimonials, insights };
