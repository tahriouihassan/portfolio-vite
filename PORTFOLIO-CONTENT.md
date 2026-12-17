# Editing the portfolio

Everything you'll normally change is data: you shouldn't need to touch a component. Run `npm run dev` to see changes live at http://localhost:4321, and `npm run check` before you push (it catches typos in data files and missing French copy).

**Quick map**

| I want to change… | Edit |
|---|---|
| Email, booking link, WhatsApp, form key | `src/consts.ts` → `CONTACT` |
| Availability badge ("Available for…") | `src/consts.ts` → `AVAILABILITY.status` |
| Name, title, years of experience, URL | `src/consts.ts` → `SITE` |
| Proof figures (Upwork JSS, brands) | `src/consts.ts` → `PROOF` (and the homepage `proof.stats` in `src/copy/en.ts` + `fr.ts`) |
| Social profiles | `src/consts.ts` → `SOCIALS` |
| Analytics (GA4, Plausible, Umami) | `src/consts.ts` → `ANALYTICS` (see [CONVERSION-TRACKING.md](CONVERSION-TRACKING.md)) |
| Prices and whether they're public | `src/data/pricing.ts` |
| A service page (/laravel-rescue/ etc.) | `src/data/services/<slug>.ts` |
| Engagement models (homepage, services) | `src/data/engagements.ts` |
| Agency page copy | `src/data/landing/agencies.ts` |
| Founders page copy | `src/data/landing/founders.ts` |
| Contact form options and `?service=` presets | `src/data/contact.ts` |
| Homepage, services hub, about, contact, work copy | `src/copy/en.ts` + `src/copy/fr.ts` |
| Career timeline, skills (About + Resume) | `src/data/experience.ts` |
| Projects and case studies | `src/content/projects/*.md(x)` |
| Testimonials | `src/content/testimonials/*.yaml` |
| Articles | `src/content/insights/*.md` |

---

## 1. Contact details

`src/consts.ts` → `CONTACT`:

- `email`: used everywhere (footer, contact page, resume, error messages, JSON-LD). **To switch to `hassan@tahrioui.me`**: set up the mailbox, send yourself a test, change this one value, then update `public/llms.txt`. If you want form messages delivered to the new address too, create a new Web3Forms key for it and replace `web3formsKey`.
- `bookingUrl`: every "Book a call" button. Swap for a cal.com link if you change tools.
- `web3formsKey`: the Web3Forms access key. Form messages go to the inbox the key was created with, currently tahrioui.hsn@gmail.com, whatever `email` says. Check your spam folder for the first few and mark them "not spam". The key is public by design (it can only email you), not a secret.
- `whatsapp`: digits only. Set `""` to hide WhatsApp links.

## 2. Availability

`src/consts.ts` → `AVAILABILITY.status`: `"available"`, `"limited"` or `"unavailable"`. The badge text for each state is right below it (English and French). It appears in the hero, the header menu, the contact page, and the agency, founder and service pages.

Don't put dates or weekly hours in these labels unless you're sure of them.

## 3. Pricing

`src/data/pricing.ts` holds every starting price in one place:

| Key | Starting price | Used on |
|---|---|---|
| `technicalAssessment` | $299 | /for-founders/ assessment, engagement "Technical review" |
| `checkoutAudit` | $299 | /checkout-audit/ |
| `laravelAssessment` | $499 | /laravel-rescue/ |
| `nextjsPerformanceAudit` | $499 | /nextjs-performance/ |
| `maintenance` | $499/month | /website-maintenance/ |
| `developmentRetainer` | $1,500/month | engagement "Ongoing development", agency page |
| `technicalLeadership` | $2,500/month | /fractional-technical-lead/ |
| `customDevelopment` | quoted | /laravel-developer/, /nextjs-developer/, projects |

**Every price is hidden (`public: false`) by default.** While hidden, visitors see the `hiddenNote` instead ("Fixed price, agreed before I start"). To publish one price, set its `public: true`. It then shows as "From $499" on its pages, and the Service structured data gets an Offer with that minimum price. Nothing else changes.

Don't add fake discounts, countdowns or "only 2 spots left" copy.

## 4. Service pages

Each service page is one file in `src/data/services/` (e.g. `laravel-rescue.ts`) rendered by `src/views/ServiceLandingPage.astro` at `/<slug>/`. A file contains: SEO title and description, hero, pains, what's included and excluded, deliverables, relevant experience, example scenarios, process, FAQ, case studies, related services and the closing CTA.

- **Edit a page:** edit its file. Keep paragraphs unique to that page; the pages are meant to answer different problems.
- **Add a page:** copy an existing file, change `slug`, register it in `src/data/services/index.ts`, and add a matching option or alias in `src/data/contact.ts` so its CTA preselects the form. Generate its social image with `npm run og` (after adding it to the list in `scripts/og-images.mjs`).
- **Remove a page:** remove it from `index.ts` and add a permanent redirect in `vercel.json` to the closest page.

`contactService` is the `?service=` value its CTA sends to the contact form. `price` is a key from `pricing.ts`. `reviews` lists the testimonials shown on the page (file names from `src/content/testimonials/`, without `.yaml`); pick reviews whose project fits the service, or leave it out to show none.

Under the pains list, every service page shows a short prompt ("Recognize any of these?") whose button uses `hero.cta`. Its wording is shared by all service pages and lives in `ServiceLandingPage.astro`.

## 5. Agency and founder pages

- `/agencies/`: copy in `src/data/landing/agencies.ts`, engagement options in `src/data/engagements.ts` → `AGENCY_ENGAGEMENTS`.
- `/for-founders/`: copy in `src/data/landing/founders.ts`; the assessment offer (what's included, scope limits) in `src/data/engagements.ts` → `ASSESSMENT`.
- The short prompt under the problem list on each page is `problems.cta` (agencies) and `audience.cta` (founders). Which reviews appear is set where `<ReviewsBlock ids={…} />` is used in `src/pages/agencies.astro` and `src/pages/for-founders.astro`.

These are the pages you send in outreach; see [OUTREACH-LANDING-PAGES.md](OUTREACH-LANDING-PAGES.md).

## 6. Page copy (English and French)

The homepage, services hub, work, case-study frame, about and contact pages exist in English and French. Their text lives in `src/copy/en.ts` and `src/copy/fr.ts`.

`fr.ts` is typed against `en.ts`: add a key in English and forget French, and `npm run check` fails instead of English quietly appearing on a French page.

The agency, founder, service, resume and insights pages are English only. French pages link to them with an "(EN)" marker.

The "Start where it fits" links under the homepage hero are `hero.router` in both files; keep one link per audience you actively target.

Writing rules used across the site: first person, concrete, short paragraphs, American spelling. No "cutting-edge", "unlock", "empower", "transform your digital presence" and similar.

## 7. Projects and case studies

One file per project in `src/content/projects/`. The filename is the URL (`my-project.md` → `/projects/my-project/`). Copy `_template.md` to start; it documents every field.

Key fields: `relationship` (how you relate to it: "I lead development", "My product, built solo", "Built at a previous employer"), `team` (be precise about your part), `highlights` (what you personally delivered), `outcome` (only facts you can back up), `relatedServices` (service slugs linked at the end), `stage` (`live`, `in-development`, `prototype`, `offline`), `imageStyle` (`screenshot` or `fill`).

- **Case study:** anything below the frontmatter becomes a full case study. Use `.mdx` to include the `FlowDiagram` component (see `visitfootball.mdx`). Recommended headings: Overview, Business context, My role and the team, Key challenges, Architecture, Decisions and trade-offs, Outcomes, Lessons learned.
- **French version:** `src/content/projects-fr/<same-filename>.md(x)` with `seoTitle`, `description` and the translated body.
- **Screenshots:** genuine ones only, in `src/assets/featured/`. Astro produces responsive WebP versions automatically.

Never publish client revenue, traffic, internal URLs, credentials or architecture details that could expose a client.

## 8. Testimonials

`src/content/testimonials/*.yaml`. Real, verbatim quotes only. `highlight` is a phrase from the quote to emphasize (must appear in it exactly). `rating` only if the platform shows it. `featured: false` keeps a quote off the homepage. No review/rating structured data is emitted, on purpose.

Reviews also appear on `/agencies/`, `/for-founders/` and each service page (see sections 4 and 5). When you get a review from agency or long-term work, add it here and put it on the pages it fits; it will be stronger proof there than the current freelance reviews.

## 9. Experience, skills and the resume PDF

`src/data/experience.ts` feeds the About timeline and `/resume/`. The PDF (`public/Hassan-Tahrioui-Resume.pdf`) is rendered from `/resume/` with print styles:

```bash
npm run resume:pdf   # builds the site, then writes the PDF (needs Chrome)
```

Commit the regenerated PDF; Vercel serves the committed file.

## 10. Insights (articles)

Articles live in `src/content/insights/` as Markdown (or MDX). Frontmatter: `title`, `description`, `category` (Engineering, E-commerce, Agencies, Founders, Leadership), `publishedAt`, `updatedAt`, `draft`, `relatedServices`, `relatedCaseStudies`.

- New articles are drafts (`draft: true`). **Drafts show in `npm run dev` but are never built for production**, so they can't be indexed.
- To publish: replace every `[YOUR INPUT]`, set `draft: false` and a `publishedAt` date. The `/insights/` index and the footer link appear automatically once one article is published.
- Three drafts are waiting for your input; the full topic backlog is in [SEO-STRATEGY.md](SEO-STRATEGY.md).

## 11. Social images and icons

- `npm run og`: builds the site and regenerates the 1200×630 social images in `public/og/` from each page's eyebrow and H1 (case studies include their screenshot). Re-run after changing a page's headline, and commit the PNGs.
- `npm run icons`: regenerates the PNG/ICO favicons from `public/favicon.svg`. The header mark (`src/components/Monogram.astro`) uses the same drawing.

## 12. Before you deploy

```bash
npm run check   # types and data
npm run build   # must finish without errors
npm run preview # look at it
```

Also keep `public/llms.txt` in sync when your role, availability or key pages change. It's the plain-text summary AI search tools read.
