import type { ServicePage } from "./types";

export const nextjsPerformance: ServicePage = {
  slug: "nextjs-performance",
  order: 6,
  icon: "gauge",
  name: "Next.js performance audit",
  summary:
    "Find out why your Next.js application is slow, in the browser and on the server, and get a ranked list of fixes with the expected effect of each.",
  group: "fix",
  contactService: "nextjs-performance",
  price: "nextjsPerformanceAudit",
  entryOffer: "Next.js performance audit",
  seo: {
    title: "Next.js Performance Audit & Core Web Vitals",
    description:
      "A Next.js performance audit: Core Web Vitals, rendering, caching, bundle size, images, API and database bottlenecks. Ranked fixes, no score promises.",
  },
  hero: {
    eyebrow: "Next.js performance",
    h1: "Your Next.js app should be fast. Let's find out why it isn't.",
    lead: "Slow Next.js applications are rarely slow for one reason. It's usually a mix of rendering choices, caching, heavy client bundles, unoptimized images and a slow API or database behind it all. I measure where the time goes, front to back, and tell you what to fix first.",
    cta: "Request a performance audit",
  },
  pains: {
    heading: "Common symptoms",
    items: [
      "Core Web Vitals are failing in Search Console, and fixes so far haven't moved them.",
      "Pages feel fast locally but slow in production, or slow for some users only.",
      "Time to first byte is high because every request waits on the database or an API.",
      "The JavaScript bundle keeps growing and interactions feel sluggish on mid-range phones.",
      "Builds take a long time, or caching behaves differently from what you expected.",
    ],
  },
  included: {
    heading: "What the audit covers",
    items: [
      { title: "Core Web Vitals", body: "LCP, CLS and INP from field data where you have it, lab measurements where you don't, page type by page type." },
      { title: "Rendering strategy", body: "Which routes are static, server-rendered or dynamic, and whether that matches what each page needs." },
      { title: "Caching", body: "Data, route and CDN caching, revalidation, and what's being refetched on every request." },
      { title: "JavaScript and images", body: "Bundle composition, client components that could run on the server, third-party scripts, image sizes and formats." },
      { title: "Server and data", body: "Slow API calls and database queries behind server-rendered pages, and N+1 patterns in data fetching." },
      { title: "Technical SEO", body: "Crawlability, metadata, canonical tags and the rendering issues that hide content from search engines." },
    ],
  },
  excluded: {
    heading: "What I won't promise",
    items: [
      "A specific Lighthouse score. Scores vary between runs and devices; I report measured before and after numbers instead.",
      "Instant results in Search Console. Field data updates over a 28-day window.",
      "Implementation within the audit. Fixes are quoted separately, or your team can use the report.",
    ],
  },
  deliverables: {
    heading: "What you receive",
    items: [
      "Measurements for your key page types, with how they were taken",
      "The main bottlenecks, explained in plain language and in technical detail",
      "A ranked fix list with the expected effect and effort of each item",
      "Code-level pointers for your developers: files, components, queries",
      "A walkthrough call, and an estimate if you want me to implement the fixes",
    ],
  },
  experience: {
    heading: "Relevant experience",
    body: "On the platforms I lead, page speed and search visibility are commercial concerns: organic search brings in customers in several languages, so rendering and performance decisions affect sales.",
    points: [
      "Server-side rendered match, club and competition pages across several languages and brands.",
      "PostgreSQL and Redis behind Next.js storefronts, and Cloudflare in front of them.",
      "Technical SEO for multilingual sites: hreflang, sitemaps, canonical URLs and structured data.",
      "This site: static pages, self-hosted fonts and almost no client-side JavaScript.",
    ],
  },
  scenarios: {
    heading: "What it often turns up",
    items: [
      {
        title: "Everything is dynamic",
        body: "One cookie read in a shared layout makes every route render on demand. Moving it down the tree makes most pages static again.",
      },
      {
        title: "The hero image is the bottleneck",
        body: "The largest image on the page is lazy-loaded, oversized or served from a slow origin. A few attribute changes fix LCP on every page that uses it.",
      },
      {
        title: "The slow part isn't Next.js",
        body: "Server rendering waits on an unindexed query or a chain of sequential API calls. Fixing the backend does more than any frontend change.",
      },
    ],
  },
  process: {
    heading: "How it works",
    steps: [
      { title: "Scope", body: "Which pages and user journeys matter most, plus access to analytics and Search Console if you have them." },
      { title: "Measure", body: "Field data, lab tests and server timings on the agreed page types." },
      { title: "Diagnose", body: "Trace each slow path to its cause in the code, the caching or the infrastructure." },
      { title: "Report and call", body: "The written report and a walkthrough, with an optional estimate for fixes." },
    ],
  },
  faq: [
    {
      q: "Do you need access to our code?",
      a: "For a useful audit, yes, read access to the repository. A surface audit from the outside is possible but finds less.",
    },
    {
      q: "Is this only for the App Router?",
      a: "No. I audit App Router and Pages Router applications. The levers are different, and the report reflects which you use.",
    },
    {
      q: "Can you implement the fixes?",
      a: "Yes. Many teams have me implement the top items and their own developers handle the rest.",
    },
    {
      q: "What if our backend is the problem?",
      a: "Then the report says so. I work across the stack, so the audit follows the slow request wherever it goes: API, database or third-party service.",
    },
  ],
  caseStudies: ["visitfootball"],
  related: ["nextjs-developer", "website-maintenance", "fractional-technical-lead"],
  reviews: ["2-upwork-sibaji"],
  closing: {
    heading: "Send me the slow pages",
    body: "Share the URLs that matter and what 'slow' means for you: a failing metric, user complaints or a gut feeling. I'll tell you what I'd measure first.",
  },
  fr: {
    name: "Audit de performance Next.js",
    summary:
      "Comprendre pourquoi votre application Next.js est lente, côté navigateur comme côté serveur, avec une liste de corrections classées par effet attendu.",
  },
};
