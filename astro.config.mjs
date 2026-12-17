import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

// https://astro.build/config
// Tailwind is wired through postcss.config.cjs (more reliable than the
// @astrojs/tailwind integration for honoring a custom `content` config).
export default defineConfig({
  site: "https://www.tahrioui.me",
  // Vercel serves every page with a trailing slash (vercel.json); build the
  // same shape so canonical URLs, links and the sitemap all agree.
  trailingSlash: "ignore",
  // Fetch internal pages on hover/focus so navigation feels instant,
  // without a client-side router.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    mdx(),
    sitemap({
      // Google uses lastmod to decide when to re-read a sitemap; the site is
      // only rebuilt when content changes, so the build date is accurate.
      lastmod: new Date(),
      // Utility pages that shouldn't be indexed.
      filter: (page) => !/\/(404|og)\//.test(page) && !page.endsWith("/404"),
    }),
  ],
  // Light code blocks to match the site (Insights articles).
  markdown: {
    shikiConfig: { theme: "github-light" },
  },
  build: {
    inlineStylesheets: "auto",
  },
});
