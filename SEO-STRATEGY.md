# SEO strategy

How the site is set up for search, which page targets which intent, and what to write next.

## Technical setup

| Area | How it works | Where |
|---|---|---|
| Rendering | Static HTML for every page (Astro), no client-side routing | `astro.config.mjs` |
| Canonical host | `https://www.tahrioui.me`. The apex domain 301s to www (Vercel domain setting) | `SITE.url` in `src/consts.ts` |
| Trailing slashes | Every URL ends in `/`. Vercel redirects the slashless form (308), and canonicals, sitemap and internal links all use the slash | `vercel.json`, `src/i18n.ts` → `withSlash` |
| Titles | `<page title> \| Hassan Tahrioui`, unique per page (checked in QA). The homepage uses `SITE.title` (English, "Hassan Tahrioui \| Senior Full-Stack Engineer, Laravel & Next.js") and `meta.home.title` in `fr.ts`, so the main search terms are in the most-linked page's title | `title` prop of `BaseLayout` |
| Descriptions | Unique per page, from the page's data file | same |
| Canonical + hreflang | Self-referencing canonical on every page; `en`/`fr`/`x-default` alternates where a translation exists | `src/layouts/BaseLayout.astro` |
| Open Graph / X | Title, description, 1200×630 image (per-page images in `public/og/`), `article` type on case studies | `BaseLayout`, `scripts/og-images.mjs` |
| Sitemap | `@astrojs/sitemap` → `sitemap-index.xml` + `sitemap-pages.xml`; excludes 404, drafts never built | `astro.config.mjs` |
| Robots | Allow all; both sitemaps listed | `public/robots.txt` |
| Redirects | `/work`, `/agency`, `/founders`, `/cv` and English-only `/fr/…` paths → permanent redirects | `vercel.json` |
| Breadcrumbs | Visible trail on inner pages + `BreadcrumbList` JSON-LD from the same data | `Breadcrumbs.astro`, `BaseLayout` |
| Headings | Exactly one `<h1>` per page (checked in QA) | |
| Images | Astro `<Image>` → responsive WebP with width/height (no layout shift), descriptive `alt`, lazy below the fold | `ProjectImage.astro` |
| 404 | Real 404 status on Vercel, `noindex` | `src/pages/404.astro` |
| AI crawlers | Plain-text summary for LLM-based search | `public/llms.txt` |

### Structured data

One graph per page (`src/layouts/BaseLayout.astro`, helpers in `src/lib/seo.ts`):

- Every page: `WebSite`, `Person` (name, job title, `sameAs` for every profile in `SOCIALS`, `knowsAbout`), and an `Organization` for Tracefox with the Person as `founder`.
- `/about/`: `ProfilePage` → `Person`.
- Service pages, `/agencies/`, `/for-founders/`: `WebPage` + `Service` (provider = Person, `areaServed` = the client markets in `MARKETS` in `src/consts.ts`, `availableLanguage`, and an `audience` on the agency and founder pages) + `FAQPage`. An `Offer` with a minimum price is added only when that price is public in `pricing.ts`. `areaServed` lists where clients are, not offices.
- `/services/`, `/projects/`: `CollectionPage` (+ `ItemList` of services).
- Case studies: `Article` about a `CreativeWork`.
- Insights articles: `Article` with dates.
- `/contact/`: `ContactPage` + `FAQPage`.

Deliberately **not** used: `Review`/`AggregateRating` (testimonials are shown but not marked up, since self-serving review markup isn't eligible and could look like fabricated ratings), `LocalBusiness` (no office to describe), and any location markup beyond the country.

Validate after changes with the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org validator](https://validator.schema.org/).

## Page ↔ search intent map

Each commercial page targets one intent. Don't create a second page for the same intent; improve the existing one instead.

| Page | Primary intent | Supporting terms (use naturally) |
|---|---|---|
| `/` | Hassan Tahrioui (brand) · senior full-stack engineer | remote full-stack engineer, technical lead, Laravel Next.js developer |
| `/agencies/` | freelance developer for agencies | developer for digital agencies, white-label Laravel developer, agency development support, Laravel developer for European companies |
| `/for-founders/` | SaaS technical consultant | technical partner for SaaS founders, MVP review, AI-built MVP to production |
| `/laravel-developer/` | freelance Laravel developer · hire Laravel developer | Laravel API development, Laravel upgrades, Laravel e-commerce |
| `/nextjs-developer/` | freelance Next.js developer · senior Next.js developer | Next.js SEO, React developer, Next.js migration |
| `/laravel-rescue/` | Laravel application rescue | take over Laravel project, Laravel developer disappeared, fix Laravel application |
| `/website-maintenance/` | Laravel maintenance services | website maintenance retainer, Next.js maintenance, application support |
| `/checkout-audit/` | e-commerce checkout audit | checkout testing, WooCommerce/Shopify checkout problems, payment integration issues |
| `/nextjs-performance/` | Next.js performance consultant | Core Web Vitals, slow Next.js app, Next.js speed audit |
| `/fractional-technical-lead/` | fractional technical lead | part-time CTO, technical leadership for startups |
| `/projects/visitfootball/` | multi-brand e-commerce platform case study | Next.js Strapi multi-brand, multilingual e-commerce |
| `/projects/tracefox/` | Tracefox · building a SaaS solo | Playwright checkout testing, BullMQ workers |
| `/resume/` | Hassan Tahrioui resume | senior full-stack engineer resume |

**No geographic doorway pages.** Country focus (Netherlands, UK, Germany, Nordics, US) is expressed through real content: working with Dutch teams since 2021, CET working hours, the agency page. Don't create "/laravel-developer-netherlands/" style pages.

## Internal linking

- Homepage "Where I can help" links each problem to its service page with descriptive anchors.
- Every service page links to related services, relevant case studies and the contact form with `?service=` preset.
- Case studies link to their `relatedServices`; service pages link back to case studies.
- Case-study text also links to service pages in context (e.g. "Next.js and server-side rendering" → `/nextjs-developer/`, "checkout audit" → `/checkout-audit/`, "SaaS founders who need a technical partner" → `/for-founders/`). Add a link like this when a sentence genuinely describes the service; don't force one into every paragraph.
- The homepage's "Start where it fits" links point straight to `/agencies/`, `/for-founders/`, `/laravel-rescue/` and `/resume/`, which passes the homepage's link weight to the main landing pages.
- Footer lists every service page plus the agency and founder pages.
- Use descriptive anchor text ("Laravel rescue", "checkout audit"), not "click here".

## Measuring

1. Add the site to [Google Search Console](https://search.google.com/search-console) (domain property) and submit `https://www.tahrioui.me/sitemap-index.xml`.
2. Watch the *Pages* report for excluded or non-indexed URLs, and *Performance* filtered by page for the intents above.
3. Bing Webmaster Tools: import from Search Console.
4. Review quarterly: which service pages get impressions but few clicks (improve title/description), which get none (improve content or internal links).

### Baseline lab scores (17 Dec 2026)

Lighthouse 12, local production build (`astro preview`, no CDN or compression), default mobile and desktop presets:

| Page | Mobile perf | Desktop perf | A11y / BP / SEO | Mobile LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 99 | 100 | 100 / 100 / 100 | 1.8 s | 0 | 0 ms |
| `/agencies/` | 100 | 100 | 100 / 100 / 100 | 1.7 s | 0 | 0 ms |
| `/for-founders/` | 100 | 100 | 100 / 100 / 100 | 1.5 s | 0 | 0 ms |
| `/contact/` | 100 | 100 | 100 / 100 / 100 | 1.5 s | 0 | 0 ms |
| `/projects/visitfootball/` | 100 | 100 | 100 / 100 / 100 | 1.7 s | 0 | 0 ms |
| `/resume/` | 100 | 100 | 100 / 100 / 100 | 1.5 s | 0 | 0 ms |
| `/laravel-rescue/` | 100 | 100 | 100 / 100 / 100 | 1.5 s | 0 | 0 ms |

These are lab numbers. Field data (INP and real LCP) appears in Search Console's *Core Web Vitals* report once the site has enough traffic.

## Content roadmap (Insights)

Articles live in `src/content/insights/`. Only publish what has real substance from your own work; no generic articles. Topics that need your personal examples are marked.

| # | Topic | Supports | Status |
|---|---|---|---|
| 1 | How to take over an existing Laravel application | /laravel-rescue/ | **Draft written**: `taking-over-laravel-application.md`. Needs one or two anonymized examples |
| 2 | What to do when your web developer disappears | /laravel-rescue/, /website-maintenance/ | Backlog. Needs your input: access-recovery story, first-week checklist |
| 3 | Why a website can be online while checkout is broken | /checkout-audit/ | **Draft written**: `website-online-checkout-broken.md`. Needs one anonymized payment/webhook example |
| 4 | How I approach multi-brand e-commerce architecture | /projects/visitfootball/, /nextjs-developer/ | Backlog. Needs your input; check what the group allows you to share |
| 5 | Common payment webhook mistakes | /checkout-audit/, /laravel-developer/ | Backlog. Strong fit: idempotency, signature checks, retries, ordering |
| 6 | How to decide whether a Laravel application needs a rewrite | /laravel-rescue/ | Backlog. Partly covered in draft 1 (section 7); can grow into its own piece |
| 7 | What a non-technical founder should check before hiring a developer | /for-founders/ | Backlog |
| 8 | When an agency should bring in a freelance developer | /agencies/ | Backlog. Ideal outreach follow-up content |
| 9 | What I learned building Tracefox independently | /for-founders/, /projects/tracefox/ | **Draft written**: `building-tracefox-solo.md`. Facts verified from the repo; needs your reflections |
| 10 | How to plan a technical audit of an existing application | /for-founders/, /laravel-rescue/ | Backlog. Can reuse the assessment structure |
| 11 | How to improve a slow Next.js application | /nextjs-performance/ | Backlog. Needs real before/after measurements to be credible |
| 12 | How to prepare an AI-built MVP for production | /for-founders/ | Backlog |

Suggested order: 3 → 1 → 9 (drafts exist), then 5 and 8 (closest to buying intent), then the rest. One solid article a month beats four thin ones.

When publishing: set `draft: false` and `publishedAt`, link it from the most relevant service page (a sentence in the FAQ or experience section is enough), and share it in outreach where it answers the prospect's problem.
