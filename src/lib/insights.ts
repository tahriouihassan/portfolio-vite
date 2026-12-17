import type { CollectionEntry } from "astro:content";

type Insight = CollectionEntry<"insights">;

/** Published articles, newest first. Drafts are included only in `npm run dev`. */
export function publishedInsights(all: Insight[], includeDraftsInDev = true): Insight[] {
  const showDrafts = includeDraftsInDev && import.meta.env.DEV;
  return all
    .filter((p) => showDrafts || (!p.data.draft && p.data.publishedAt))
    .sort((a, b) => (b.data.publishedAt?.getTime() ?? Date.now()) - (a.data.publishedAt?.getTime() ?? Date.now()));
}

/** Rough reading time at ~230 words per minute. */
export function readingTime(body: string): number {
  const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
