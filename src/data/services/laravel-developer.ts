import type { ServicePage } from "./types";

export const laravelDeveloper: ServicePage = {
  slug: "laravel-developer",
  order: 1,
  icon: "code",
  name: "Laravel development",
  summary:
    "New features, APIs, integrations and upgrades for Laravel applications, from someone who has shipped Laravel e-commerce, classifieds and booking platforms.",
  group: "build",
  contactService: "laravel",
  price: "customDevelopment",
  entryOffer: "Scoped feature or project",
  seo: {
    title: "Freelance Laravel Developer for Business Applications",
    description:
      "Hire a senior freelance Laravel developer for custom business applications, REST APIs, third-party integrations, upgrades and e-commerce. Remote, European hours.",
  },
  hero: {
    eyebrow: "Freelance Laravel developer",
    h1: "A senior Laravel developer for the application your business runs on.",
    lead: "I build and extend Laravel applications: custom business tools, REST APIs, integrations with the services you already pay for, and the e-commerce flows that take the money. You get clean, conventional Laravel code your next developer can read.",
    cta: "Discuss your Laravel project",
  },
  pains: {
    heading: "When teams usually call me",
    items: [
      "You have a Laravel application and a backlog of features nobody has time to build.",
      "A new integration (payments, a CRM, a supplier API, an ERP) needs to be built properly, with retries and error handling.",
      "Your application is a few major versions behind, and every upgrade attempt stalls.",
      "Pages and reports have become slow as the data grew, and nobody knows which queries are to blame.",
      "You need a custom internal tool or customer portal, and off-the-shelf software doesn't fit the way you work.",
    ],
  },
  included: {
    heading: "What I can build and maintain",
    items: [
      {
        title: "Custom business applications",
        body: "Admin panels, customer portals, booking and order flows, internal tools. Modelled on how your team actually works, not on a template.",
      },
      {
        title: "REST APIs",
        body: "Versioned, authenticated APIs for your mobile app, frontend or partners, with validation, rate limits and documentation.",
      },
      {
        title: "Third-party integrations",
        body: "Payment providers, accounting and CRM tools, shipping and supplier APIs. Queued, retried and logged, so a slow partner doesn't take your app down with it.",
      },
      {
        title: "E-commerce features",
        body: "Carts, checkouts, discount logic, order workflows, invoices and transactional email.",
      },
      {
        title: "Database work",
        body: "Schema changes, migrations on live data, indexing and fixing the N+1 queries that slow down list pages and reports.",
      },
      {
        title: "Laravel upgrades",
        body: "Moving an application up through major Laravel and PHP versions in steps, with the risky changes isolated and tested before they reach production.",
      },
    ],
  },
  excluded: {
    heading: "What this isn't",
    items: [
      "WordPress, WooCommerce theme or plugin development. For WooCommerce checkout problems, see the checkout audit.",
      "Visual design from scratch. I work from your designs or a design system, and I'm comfortable making sensible UI decisions when there isn't one.",
      "Native mobile apps. I build the API they talk to.",
    ],
  },
  deliverables: {
    heading: "What you get",
    items: [
      "Working code in your repository, through pull requests your team can review",
      "Migrations and seeders that run cleanly on every environment",
      "Tests around the parts that handle money, permissions and data changes",
      "Short written notes on anything non-obvious: setup, environment variables, queues and scheduled jobs",
      "A deployment plan agreed with you, so releases don't surprise anyone",
    ],
  },
  experience: {
    heading: "Relevant experience",
    body: "I've built Laravel applications from scratch for companies and clients, and I now lead development on production platforms where checkout, data and uptime directly affect revenue.",
    points: [
      "Built e-Coopera's e-commerce site from scratch with Laravel and Nuxt, backend and storefront.",
      "Built 7eco24, a high-volume classifieds site with more than 400,000 ads, in Laravel.",
      "Built L'Moniteur, a live booking platform that connects learner drivers with driving instructors across Morocco (Laravel API, Flutter app).",
      "Built client websites full-stack for a web development agency, and an ERP for Audit Action Plus.",
      "Today: lead developer for four ticketing and travel brands, responsible for releases, code review and production.",
    ],
  },
  scenarios: {
    heading: "Example engagements",
    items: [
      {
        title: "A supplier integration for an online shop",
        body: "Import stock and prices from a supplier API every hour, flag mismatches for a human to review, and never overwrite manual changes. Built as queued jobs with logging, so a slow supplier never blocks the shop.",
      },
      {
        title: "A customer portal on top of an existing app",
        body: "Customers log in to see their orders, download invoices and update their details, using the data and permission rules the application already has.",
      },
      {
        title: "Upgrading an application two major versions",
        body: "Inventory the packages that block the upgrade, replace the abandoned ones, upgrade one major version at a time on a branch, and release behind a staging check.",
      },
    ],
  },
  process: {
    heading: "How we'd work",
    steps: [
      { title: "Call", body: "30 minutes on what you need and why. I'll ask to see the repository if there is one." },
      { title: "Estimate", body: "A written scope with the approach, risks and a fixed price or an hourly estimate." },
      { title: "Build", body: "Small pull requests, a staging environment and short progress updates you don't have to chase." },
      { title: "Release and hand over", body: "A planned release, then notes your team can maintain from. Ongoing support if you want it." },
    ],
  },
  faq: [
    {
      q: "Which Laravel versions do you work with?",
      a: "Current versions for new work, and older applications as they are. If yours is several versions behind, I'll tell you whether to upgrade first or build on what's there, and why.",
    },
    {
      q: "Can you work on a Laravel app someone else built?",
      a: "Yes, that's most Laravel work. If the codebase is in rough shape, I'd start with a short assessment rather than guessing. See the Laravel rescue page for how that works.",
    },
    {
      q: "Do you work with Livewire, Inertia or a separate frontend?",
      a: "Yes. I've built Laravel backends behind Vue and Nuxt frontends, and I work with Inertia. I'll follow what your application already uses rather than introduce something new without a reason.",
    },
    {
      q: "Hourly or fixed price?",
      a: "Fixed price when the scope is clear enough to estimate honestly; hourly or a monthly retainer for open-ended work. You'll know which before anything starts.",
    },
  ],
  caseStudies: ["visitfootball", "tracefox"],
  related: ["laravel-rescue", "website-maintenance", "agencies"],
  reviews: ["1-upwork-portfolio"],
  closing: {
    heading: "Tell me about your Laravel application",
    body: "Send me a short description of what you need, and a link to the app if it's live. I'll reply with how I'd approach it and what I need from you to give an estimate.",
  },
  fr: {
    name: "Développement Laravel",
    summary:
      "Nouvelles fonctionnalités, API, intégrations et mises à jour pour vos applications Laravel, par un développeur qui a livré des plateformes e-commerce, d'annonces et de réservation.",
  },
};
