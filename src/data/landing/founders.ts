/**
 * Copy for /for-founders/: SaaS founders, technical or not.
 * The assessment offer itself (what's included, scope) lives in
 * src/data/engagements.ts → ASSESSMENT, and its price in pricing.ts.
 */
export const FOUNDERS = {
  seo: {
    title: "Technical Partner for SaaS Founders",
    description:
      "A senior engineer for SaaS founders: review an existing or AI-built MVP, make it production-ready, add billing and sort out infrastructure. Starts with an assessment.",
  },
  hero: {
    eyebrow: "For SaaS founders",
    h1: "An experienced technical partner for your SaaS.",
    lead: "Whether you've just built an MVP, inherited a codebase or lost your developer, I help you understand what you have, fix what's risky and keep shipping. I've built and run a SaaS myself, so I know which corners can be cut and which can't.",
    primary: "Start with a technical assessment",
    secondary: "Book a call",
  },
  audience: {
    eyebrow: "Who I work with",
    heading: "Founders in one of these situations",
    // Short prompt shown right under the list.
    cta: {
      heading: "Recognize your situation?",
      body: "Tell me what you've built, how it was built and what's worrying you. I'll tell you whether an assessment is the right first step, or what is.",
      label: "Describe your product",
    },
    items: [
      { title: "Non-technical founders", body: "You need someone to translate between the business and the code, and to be straight with you about both." },
      { title: "Bootstrapped founders", body: "Every hour of development has to count. I'll help you spend it on what customers pay for." },
      { title: "Solo founders", body: "A senior second opinion before decisions that are hard to undo." },
      { title: "Recently acquired SaaS", body: "You bought a product and now need to understand the code and infrastructure that came with it." },
      { title: "Your developer is unavailable", body: "The person who built it has moved on, and you need continuity without a rewrite." },
      { title: "MVPs built with AI tools", body: "It works in a demo. Now it needs to be secure, maintainable and ready for paying customers." },
      { title: "Looking for a part-time partner", body: "Ongoing technical leadership without a full-time CTO." },
    ],
  },
  help: {
    eyebrow: "How I can help",
    heading: "From first review to a product you can grow",
    groups: [
      {
        title: "Understand what you have",
        items: [
          { title: "Understanding an existing codebase", body: "What's there, how it fits together and where it's fragile, explained without jargon." },
          { title: "Reviewing AI-generated applications", body: "Security, data handling and structure checked in code that was written fast." },
          { title: "Technical decision-making", body: "Build or buy, rewrite or refactor, which hosting, which framework: with the trade-offs written down." },
          { title: "Hiring and reviewing developers", body: "Defining the role, assessing candidates and agencies, and reviewing their work." },
        ],
      },
      {
        title: "Make it production-ready",
        items: [
          { title: "From MVP to maintainable app", body: "Structure, tests and conventions that let you keep shipping without everything breaking." },
          { title: "Authentication and authorization", body: "Accounts, teams, roles and permissions done properly, including the edge cases." },
          { title: "Database architecture", body: "A data model that matches your business, with migrations, indexes and backups." },
          { title: "Background processing", body: "Queues and scheduled jobs for anything slow, so the app stays responsive." },
          { title: "Application reliability", body: "Error tracking, monitoring and alerts, so you hear about problems before customers do." },
        ],
      },
      {
        title: "Run and grow it",
        items: [
          { title: "Subscription billing", body: "Plans, trials, upgrades and webhooks with Stripe, and the plan limits that go with them." },
          { title: "Infrastructure and deployment", body: "Environments, deployments and costs that make sense for your stage." },
          { title: "Development roadmaps", body: "A sequenced plan from business goals to shipped features." },
        ],
      },
    ],
  },
  tracefox: {
    eyebrow: "Proof",
    heading: "I've built a SaaS myself.",
    lead: "Tracefox is my own product: automated checkout testing for e-commerce stores and agencies. I designed, built and run it alone, so every item below was my decision and my problem.",
    items: [
      { title: "Product decisions", body: "What to build and what to leave out, positioning and public pricing: a free plan and three paid tiers." },
      { title: "Architecture", body: "A Next.js app on PostgreSQL, with slow work moved to a separate worker process." },
      { title: "Development", body: "Every part of it, from the marketing site to the test engine." },
      { title: "Browser automation", body: "Playwright driving Chromium through real checkouts, with failures confirmed by a re-run." },
      { title: "Background processing", body: "BullMQ and Redis queues for scheduled runs, site scans and monthly reports." },
      { title: "Billing", body: "Stripe subscriptions, trials and plan limits enforced across the app." },
      { title: "Deployment", body: "Web app and worker deployed as separate services on Railway." },
      { title: "Monitoring", body: "Queue dashboards and a daily reliability check that alerts when failure rates rise." },
      { title: "Product iteration", body: "Narrowed the product to one main job, and moved job infrastructure in-house when the hosted option became a constraint." },
    ],
    cta: "Read the Tracefox case study",
  },
  assessment: {
    eyebrow: "Low-commitment first step",
    heading: "Start with a technical assessment.",
    lead: "Before you commit to a build, a rewrite or a monthly arrangement, get an independent view of what you have and what to do next.",
    receivesHeading: "What you receive",
    scopeHeading: "Scope",
    cta: "Request an assessment",
  },
  faq: [
    {
      q: "I'm not technical. Will I understand the assessment?",
      a: "Yes. The report starts with a plain-language summary of the risks and what I'd do about them. The technical detail is there for whoever works on the code next.",
    },
    {
      q: "My app was built with AI coding tools. Can you work with it?",
      a: "Yes. I review it like any other codebase: security, data handling, structure and what it would take to maintain. Some AI-built apps need small fixes, some need parts rebuilt. You'll know which, and why.",
    },
    {
      q: "Do I have to hire you after the assessment?",
      a: "No. The roadmap is yours to use with any developer.",
    },
    {
      q: "Can you become our long-term technical partner?",
      a: "Yes. Founders often continue with a monthly arrangement covering development and technical leadership. That's decided after the assessment, not before.",
    },
    {
      q: "What stacks do you work with?",
      a: "Mainly Next.js, React, Node.js, Laravel and Nuxt, on PostgreSQL or MySQL, with Redis and Stripe. If yours is different, ask and I'll be honest about the fit.",
    },
    {
      q: "Who owns the code and accounts?",
      a: "You do. Code, infrastructure and third-party accounts stay in your name, and I'm happy to sign an NDA.",
    },
  ],
  closing: {
    heading: "Tell me about your product",
    body: "What it does, how it was built, and what's worrying you. I'll reply with what I'd look at first and whether an assessment makes sense.",
  },
};
