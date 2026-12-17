# Portfolio — Hassan Tahrioui

Personal portfolio: technical lead and senior full-stack engineer, English + French. Built with **Astro** + **Tailwind CSS**, content-driven by Markdown/YAML so adding work is a one-file change.

## Develop

```bash
npm install      # first time
npm run dev      # http://localhost:4321
npm run build    # production build to ./dist
npm run preview  # preview the production build
npm run check    # type-check Astro + data files (catches missing French copy)
npm run og       # rebuild + regenerate social images in public/og/
npm run icons    # regenerate favicons from public/favicon.svg
npm run resume:pdf # rebuild + regenerate the resume PDF (needs Chrome)
```

## Editing content

**See [PORTFOLIO-CONTENT.md](PORTFOLIO-CONTENT.md) for the full guide.** The short version:

- **Contact details, availability, analytics** → `src/consts.ts`
- **Prices (hidden by default)** → `src/data/pricing.ts`
- **Service pages** → `src/data/services/<slug>.ts`
- **Agency / founder pages** → `src/data/landing/`
- **Page copy (EN + FR)** → `src/copy/en.ts` and `src/copy/fr.ts` (French is type-checked against English)
- **Experience / resume** → `src/data/experience.ts`
- **Projects and case studies** → `src/content/projects/` (copy `_template.md`)
- **Testimonials** → `src/content/testimonials/` (real quotes only)
- **Articles** → `src/content/insights/` (drafts are dev-only)

Other docs: [SEO-STRATEGY.md](SEO-STRATEGY.md) · [CONVERSION-TRACKING.md](CONVERSION-TRACKING.md) · [OUTREACH-LANDING-PAGES.md](OUTREACH-LANDING-PAGES.md)

## Tech

- [Astro](https://astro.build) — static site, real server-rendered HTML for SEO
- Tailwind CSS (via `postcss.config.cjs`) — design tokens in `tailwind.config.mjs`, components in `src/styles/global.css`
- Geist + Geist Mono, self-hosted via Fontsource
- MDX for case studies with diagrams
- Content Collections (typed Markdown/YAML) — schema in `src/content/config.ts`
- `@astrojs/sitemap` — auto-generated `sitemap-index.xml`
- Contact form via [Web3Forms](https://web3forms.com); booking via Calendly
- Consent-gated GA4 with UTM attribution (`src/scripts/analytics.ts`)
