import type { ServicePage } from "./types";

export const websiteMaintenance: ServicePage = {
  slug: "website-maintenance",
  order: 4,
  icon: "wrench",
  name: "Application maintenance",
  summary:
    "A monthly arrangement for live Laravel, Next.js and Node.js applications: bug fixes, updates, small features and someone who knows the codebase when something breaks.",
  group: "run",
  contactService: "maintenance",
  price: "maintenance",
  entryOffer: "Monthly maintenance",
  seo: {
    title: "Laravel & Next.js Website Maintenance Retainer",
    description:
      "Monthly maintenance for Laravel, Next.js and Node.js apps: bug fixes, updates, deployments, monitoring and small features, with defined capacity.",
  },
  hero: {
    eyebrow: "Ongoing maintenance",
    h1: "A developer who already knows your application when something breaks.",
    lead: "A monthly arrangement for live web applications: bug fixes, dependency updates, small features and deployments, handled by one senior developer who stays familiar with your codebase. You reserve capacity each month, and response times are agreed in writing.",
    cta: "Ask about maintenance",
  },
  pains: {
    heading: "Who this is for",
    items: [
      "Your application is live and earning money, but nobody is responsible for keeping it healthy.",
      "Small requests pile up because they're too small for a project and too technical for your team.",
      "Dependencies haven't been updated in a long time, and you know that's a risk.",
      "Every time something breaks, you have to find a developer and explain the whole system again.",
      "You'd like a few improvements every month without hiring a full-time developer.",
    ],
  },
  included: {
    heading: "What a maintenance month can include",
    items: [
      { title: "Bug fixes", body: "Reported issues investigated and fixed, starting with whatever affects customers or revenue." },
      { title: "Dependency and security updates", body: "Framework, package and runtime updates on a regular schedule, tested before release." },
      { title: "Deployments", body: "Releases handled through a repeatable process, with a way back if something goes wrong." },
      { title: "Monitoring", body: "Error tracking, uptime and performance checks, with problems raised before your customers notice." },
      { title: "Small features", body: "Improvements and changes that fit within the month's capacity." },
      { title: "Database care", body: "Backups verified, slow queries looked at, data fixes done safely." },
    ],
  },
  excluded: {
    heading: "What's not included",
    items: [
      "24/7 on-call support. I work European business hours, and urgent response times are agreed per arrangement.",
      "Large new features or rebuilds. Those are scoped as separate projects so they don't swallow the maintenance time.",
      "Hosting fees and third-party subscriptions, which stay in your name and on your account.",
      "Unused capacity rolling over indefinitely. How unused time is handled is agreed upfront.",
    ],
  },
  deliverables: {
    heading: "Every month you get",
    items: [
      "An agreed amount of reserved development capacity",
      "Agreed response times for urgent and normal requests",
      "A short monthly summary: what was fixed, updated and shipped, and what's coming up",
      "A running list of risks and recommended improvements",
      "Code, accounts and documentation that stay yours",
    ],
  },
  experience: {
    heading: "Relevant experience",
    body: "Keeping live platforms healthy is a large part of my job. Since 2021 I've been responsible for production on a group of e-commerce platforms where downtime during a busy week costs real sales.",
    points: [
      "I run the release workflow across development, staging and production.",
      "Production troubleshooting across servers, PostgreSQL and Redis, background jobs and Cloudflare.",
      "Next.js, Nuxt, Strapi, Laravel and Node.js applications, on Vercel, DigitalOcean and Railway.",
      "I run my own SaaS in production, including its monitoring, workers and billing.",
    ],
  },
  scenarios: {
    heading: "What a month might look like",
    items: [
      {
        title: "Week one",
        body: "Dependency updates on a branch, tested on staging, released. A customer-reported bug in the account page fixed.",
      },
      {
        title: "Mid-month",
        body: "The error tracker shows a spike after a payment provider changed a response format. Patched the same day, with a note on what changed.",
      },
      {
        title: "End of month",
        body: "A small feature the sales team asked for, a slow admin report sped up, and the monthly summary sent with next month's suggestions.",
      },
    ],
  },
  process: {
    heading: "How it starts",
    steps: [
      { title: "Call", body: "What the application does, how it's hosted and what tends to go wrong." },
      { title: "Onboarding", body: "Access, a first look at the codebase and monitoring, and a list of the obvious risks." },
      { title: "Monthly rhythm", body: "Requests through one channel, work in small releases, a summary at the end of each month." },
      { title: "Review", body: "Every few months, check that the capacity still matches what you need." },
    ],
  },
  faq: [
    {
      q: "Which applications do you maintain?",
      a: "Custom web applications in Laravel, Next.js, Nuxt, Strapi and Node.js. If yours was built with something else, ask; I'll be honest about whether I'm the right fit.",
    },
    {
      q: "What if something breaks at night?",
      a: "I work European business hours and don't offer 24/7 on-call by default. Urgent response times are agreed when we set up the arrangement, and monitoring means many problems are caught before customers notice.",
    },
    {
      q: "What happens to unused hours?",
      a: "That's agreed upfront. Usually unused time is spent on the improvement list rather than rolled over indefinitely.",
    },
    {
      q: "Can I cancel?",
      a: "Yes. Notice periods are agreed upfront, and I'll hand over everything: code, documentation, access and notes on anything in progress.",
    },
    {
      q: "Do you need to take over hosting?",
      a: "No. Hosting and accounts stay in your name. I only need access to do the work.",
    },
  ],
  caseStudies: ["visitfootball", "tracefox"],
  related: ["laravel-rescue", "nextjs-performance", "agencies"],
  reviews: ["3-upwork-bugfix"],
  closing: {
    heading: "Need someone to look after your application?",
    body: "Tell me what it does, how it's built and what usually goes wrong. I'll suggest a starting arrangement.",
  },
  fr: {
    name: "Maintenance d'application",
    summary:
      "Un accord mensuel pour vos applications Laravel, Next.js et Node.js en production : corrections, mises à jour, petites évolutions, et quelqu'un qui connaît déjà le code quand quelque chose casse.",
  },
};
