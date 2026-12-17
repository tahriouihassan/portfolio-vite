import type { ServicePage } from "./types";

export const laravelRescue: ServicePage = {
  slug: "laravel-rescue",
  order: 3,
  icon: "lifebuoy",
  name: "Laravel application rescue",
  summary:
    "For Laravel applications nobody fully understands any more. I start with a fixed-price assessment, then stabilize what's breaking and make the code safe to change.",
  group: "fix",
  contactService: "laravel-rescue",
  price: "laravelAssessment",
  entryOffer: "Laravel application assessment",
  seo: {
    title: "Laravel Application Rescue & Takeover",
    description:
      "Laravel developer gone or the app keeps breaking? I assess the codebase, fix production errors, integrations, deployments and slow queries, and hand control back.",
  },
  hero: {
    eyebrow: "Laravel rescue",
    h1: "Your Laravel application has problems. I can help you take control of it.",
    lead: "Maybe the original developer has gone quiet, deployments keep failing, or every fix seems to break something else. I start by finding out what you actually have. Then I fix what's urgent and make the code safe to work on again.",
    cta: "Get your application assessed",
  },
  pains: {
    heading: "Does any of this sound familiar?",
    items: [
      "The developer who built it disappeared, and nobody else has the full picture.",
      "Production errors keep happening, but nobody knows how to fix them for good.",
      "An integration broke (payments, email, a partner API) and orders or data are going missing.",
      "Dependencies are years out of date, and updating one breaks three others.",
      "Deployments are manual, scary or failing outright.",
      "Queued jobs and scheduled tasks run sometimes, silently fail other times.",
      "Pages are slow because of database queries nobody has looked at.",
      "There's no documentation, no tests and no staging environment.",
    ],
  },
  included: {
    heading: "What the rescue covers",
    items: [
      {
        title: "Access and inventory",
        body: "Get the code, servers, domains and third-party accounts under your control, and write down what exists and where it runs.",
      },
      {
        title: "Production errors",
        body: "Set up error reporting if there isn't any, then fix the errors that cost you money or data first.",
      },
      {
        title: "Broken integrations",
        body: "Payment providers, email, webhooks and partner APIs: find where they fail and make them fail safely in future.",
      },
      {
        title: "Dependencies and security",
        body: "Outdated packages and known vulnerabilities, upgraded in a safe order.",
      },
      {
        title: "Deployments",
        body: "A repeatable way to release, a staging environment, and a way to roll back.",
      },
      {
        title: "Queues, jobs and performance",
        body: "Background workers that are monitored, scheduled tasks you can trust, and the slow queries behind your slowest pages.",
      },
    ],
  },
  excluded: {
    heading: "What I won't do",
    items: [
      "Recommend a rewrite by default. Most applications can be stabilized; I'll only suggest rebuilding parts if the assessment shows it's cheaper.",
      "Guarantee to recover data that was never backed up. I'll tell you what's recoverable once I've looked.",
      "Bypass access you don't legitimately control. If accounts are with a previous developer or agency, I'll help you request them.",
    ],
  },
  deliverables: {
    heading: "The assessment: what you receive",
    items: [
      "An inventory: code, hosting, databases, scheduled jobs, integrations and accounts",
      "The main risks, ranked by what they could cost you",
      "A prioritized fix list: what's urgent, what can wait, what to leave alone",
      "An estimate for the work you choose to go ahead with",
      "A call to walk through it, so you can make decisions without reading code",
    ],
  },
  experience: {
    heading: "Why I'm a good fit for this",
    body: "Much of my day job is keeping production systems I didn't write from scratch healthy. Since 2021 I've led development on platforms that were built by a team and partly predate me.",
    points: [
      "Production troubleshooting across servers, databases, queues and the CDN layer on live commercial platforms.",
      "Payment and webhook flows where a repeated notification must not create a second order or charge.",
      "A defined development, staging and production release workflow, which I run.",
      "Laravel applications built from scratch earlier in my career: e-commerce, classifieds and booking platforms.",
    ],
  },
  scenarios: {
    heading: "Typical situations",
    items: [
      {
        title: "The freelancer went silent",
        body: "The app is live and taking orders, but the developer stopped replying. First step: secure access to the server, code and payment accounts, then take a backup. Fixes come after that.",
      },
      {
        title: "Orders paid but not confirmed",
        body: "A payment provider's webhook fails intermittently, so some paid orders stay pending. Find the failure, process the stuck orders, and make the handler safe to receive the same event twice.",
      },
      {
        title: "Every deploy is a gamble",
        body: "Releases are done by uploading files over FTP. Move to a repository-based deploy with a staging environment, so a bad release can be rolled back in minutes.",
      },
    ],
  },
  process: {
    heading: "How the rescue works",
    steps: [
      { title: "Intro call", body: "What's broken, what it's costing you, and what access you have today." },
      { title: "Assessment", body: "A fixed-price review of the code, hosting and integrations, delivered as a written report." },
      { title: "Stabilize", body: "Fix the urgent issues first: lost data, failed payments, broken deploys." },
      { title: "Hand back control", body: "Documentation, a release process and, if you want it, ongoing maintenance." },
    ],
  },
  faq: [
    {
      q: "Do I need to give you access before we talk?",
      a: "No. The first call is just a conversation. For the assessment I'll need read access to the code and, ideally, the hosting. I'll tell you exactly what and why, and access can be removed afterwards.",
    },
    {
      q: "What if we can't reach the previous developer at all?",
      a: "That's common. If you own the domain and the hosting account, we can usually recover everything. If not, I'll help you work out who holds which account and how to request it.",
    },
    {
      q: "Will you rewrite it?",
      a: "Probably not. Rewrites are expensive and risky, and they put a working business on hold. I'll recommend rebuilding a part only when the assessment shows it costs less than keeping it.",
    },
    {
      q: "Can you also take over maintenance afterwards?",
      a: "Yes. Many rescues turn into a monthly maintenance arrangement with defined capacity. You don't have to decide that up front.",
    },
    {
      q: "My application isn't Laravel. Can you still help?",
      a: "Possibly. I also take over Next.js, Node.js, Nuxt and Strapi applications. Describe the stack and I'll tell you honestly whether I'm the right person.",
    },
  ],
  caseStudies: ["visitfootball"],
  related: ["website-maintenance", "laravel-developer", "for-founders"],
  reviews: ["3-upwork-bugfix"],
  closing: {
    heading: "Tell me what's going wrong",
    body: "A few sentences is enough: what the application does, what's breaking and what access you have. I'll reply with what I'd look at first.",
  },
  fr: {
    name: "Reprise d'application Laravel",
    summary:
      "Pour les applications Laravel que plus personne ne maîtrise. Je commence par un audit à prix fixe, puis je stabilize ce qui casse et je rends le code sûr à modifier.",
  },
};
