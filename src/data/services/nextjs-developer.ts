import type { ServicePage } from "./types";

export const nextjsDeveloper: ServicePage = {
  slug: "nextjs-developer",
  order: 2,
  icon: "layers",
  name: "Next.js development",
  summary:
    "Next.js and React applications that render fast, rank in search and connect cleanly to your backend. I lead a multi-brand Next.js platform in production.",
  group: "build",
  contactService: "nextjs",
  price: "customDevelopment",
  entryOffer: "Scoped feature or project",
  seo: {
    title: "Senior Freelance Next.js Developer",
    description:
      "Senior freelance Next.js developer for React applications, server-side rendering, technical SEO, backend integrations, migrations and production deployment.",
  },
  hero: {
    eyebrow: "Freelance Next.js developer",
    h1: "Next.js applications that are fast, findable and built to be maintained.",
    lead: "I build and extend Next.js applications for products where speed and search matter: storefronts, marketing sites with real content, dashboards and SaaS apps. I lead development on a multi-brand Next.js platform that sells in several languages, so I care about the details that affect revenue.",
    cta: "Discuss your Next.js project",
  },
  pains: {
    heading: "Typical starting points",
    items: [
      "You're building a new product or storefront and want it on Next.js from day one, done properly.",
      "Your React single-page app doesn't get indexed well, and organic traffic matters to the business.",
      "Your Next.js app works, but the codebase has grown messy: data fetching everywhere, inconsistent caching, slow builds.",
      "You need the frontend connected to a headless CMS, a commerce backend or your own API.",
      "You're moving from the Pages Router, or from another framework, and want the migration planned rather than improvised.",
    ],
  },
  included: {
    heading: "What I work on",
    items: [
      {
        title: "Application development",
        body: "Pages, features and flows in Next.js and TypeScript, with server and client components used where each makes sense.",
      },
      {
        title: "Rendering strategy",
        body: "Static, server-rendered or cached per route, chosen per page type rather than applied to the whole app.",
      },
      {
        title: "Technical SEO",
        body: "Crawlable markup, metadata, canonical URLs, hreflang for multilingual sites, sitemaps and structured data.",
      },
      {
        title: "Backend integrations",
        body: "Headless CMSs such as Strapi, commerce and payment APIs, authentication and your own services.",
      },
      {
        title: "Migrations",
        body: "Pages Router to App Router, React SPA to Next.js, or one hosting setup to another, done route by route without a big-bang release.",
      },
      {
        title: "Production deployment",
        body: "Vercel, or your own servers behind Nginx and Cloudflare, with preview environments and a release process.",
      },
    ],
  },
  excluded: {
    heading: "What this isn't",
    items: [
      "Brand and visual design from scratch. I work from your designs, and I'm careful with the ones I'm given.",
      "No-code or website-builder sites. I write and maintain real code in your repository.",
      "A guaranteed search ranking. I fix the technical side; content and links are part of the picture too.",
    ],
  },
  deliverables: {
    heading: "What you get",
    items: [
      "Typed, reviewed code in your repository",
      "A rendering and caching approach that's written down, not tribal knowledge",
      "Metadata, sitemaps and structured data that match your URL structure",
      "Preview deployments for every change, so reviews happen on real pages",
      "Handover notes covering environment variables, builds and deployments",
    ],
  },
  experience: {
    heading: "Relevant experience",
    body: "Next.js is what I work in every day. Most of it is on live, revenue-earning platforms where rendering and search directly affect sales.",
    points: [
      "Lead developer for VisitFootball and Voetbaltrips, two brands that share one server-rendered Next.js codebase, and for Voetbaltickets.nl's own Next.js frontend.",
      "Match, club and competition pages rendered on the server so they're fast and crawlable in every language.",
      "Strapi v4 backends powering multilingual content and editorial workflows.",
      "Built Tracefox, my own SaaS, on Next.js and TypeScript, from marketing site to authenticated app.",
      "Deployments on Vercel and on DigitalOcean behind Nginx and Cloudflare.",
    ],
  },
  scenarios: {
    heading: "Example engagements",
    items: [
      {
        title: "A content-heavy site on a headless CMS",
        body: "Editors manage pages in a CMS such as Strapi, Next.js renders them statically or on demand, and publishing triggers revalidation instead of a full rebuild.",
      },
      {
        title: "Adding a second language",
        body: "Localized routes, translated metadata, hreflang between language versions and a sitemap per locale, without breaking the URLs that already rank.",
      },
      {
        title: "A SaaS dashboard behind login",
        body: "Authenticated routes, server-side data access, forms with validation and a billing page wired to Stripe.",
      },
    ],
  },
  process: {
    heading: "How we'd work",
    steps: [
      { title: "Call", body: "What you're building, who it's for and what's already there." },
      { title: "Plan", body: "A short written plan: routes, rendering choices, integrations, estimate." },
      { title: "Build in previews", body: "Every change on a preview URL you can click through before it goes live." },
      { title: "Launch and hand over", body: "Redirects checked, metadata verified, documentation written." },
    ],
  },
  faq: [
    {
      q: "App Router or Pages Router?",
      a: "App Router for new projects. For existing Pages Router apps, migrating only pays off when it solves a real problem, and it can be done route by route. I'll tell you honestly if it isn't worth it yet.",
    },
    {
      q: "Do you only do frontend?",
      a: "No. I work across the stack: the API, the database, background jobs and the infrastructure. That's often where a slow or fragile Next.js app is actually being held back.",
    },
    {
      q: "Can you work with our designer or agency?",
      a: "Yes. I can build from Figma files and review implementation details with the designer, or join an agency team as an extra developer.",
    },
    {
      q: "Does it have to be hosted on Vercel?",
      a: "No. Vercel is convenient, and I also run Next.js on regular servers behind Nginx and Cloudflare. The right choice depends on your traffic, budget and team.",
    },
  ],
  caseStudies: ["visitfootball", "tracefox"],
  related: ["nextjs-performance", "agencies", "for-founders"],
  reviews: ["2-upwork-sibaji"],
  closing: {
    heading: "Building with Next.js?",
    body: "Tell me what you're building or what's not working. A link to the live site or repository helps. I'll reply with how I'd approach it.",
  },
  fr: {
    name: "Développement Next.js",
    summary:
      "Des applications Next.js et React rapides, bien référencées et proprement connectées à votre backend. Je dirige une plateforme Next.js multi-marques en production.",
  },
};
