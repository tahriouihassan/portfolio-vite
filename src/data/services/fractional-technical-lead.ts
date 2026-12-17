import type { ServicePage } from "./types";

export const fractionalTechnicalLead: ServicePage = {
  slug: "fractional-technical-lead",
  order: 7,
  icon: "compass",
  name: "Fractional technical lead",
  summary:
    "Part-time technical leadership for teams without a senior engineer in charge: architecture decisions, code review, release process and hands-on work where it matters.",
  group: "lead",
  contactService: "technical-leadership",
  price: "technicalLeadership",
  entryOffer: "Monthly technical leadership",
  seo: {
    title: "Fractional Technical Lead & Part-Time CTO",
    description:
      "Part-time technical leadership for startups, SaaS companies and agencies: architecture, roadmap, code review, releases, mentoring and hands-on development.",
  },
  hero: {
    eyebrow: "Fractional technical lead",
    h1: "Senior technical leadership, without hiring a full-time CTO.",
    lead: "Some teams don't need a full-time CTO yet, but they do need someone experienced to make technical decisions, review the work and keep releases boring. I do that part-time, and I stay hands-on in the code.",
    cta: "Discuss technical leadership",
  },
  pains: {
    heading: "This fits when",
    items: [
      "You have developers, but nobody senior to make architecture calls or review their work.",
      "Technical debt is slowing every release, and you need someone to decide what to tackle first.",
      "Releases are stressful, and production incidents are handled ad hoc.",
      "A non-technical founder needs a trusted technical voice for decisions, hiring and vendor choices.",
      "Your team is growing and needs a development process that scales with it.",
    ],
  },
  included: {
    heading: "What I take on",
    items: [
      { title: "Architecture decisions", body: "Data models, service boundaries, build-versus-buy, with the trade-offs written down so the team can see and challenge them." },
      { title: "Engineering roadmap", body: "Turning business goals into a sequenced technical plan your developers can actually deliver." },
      { title: "Code review", body: "Reviewing pull requests for correctness, security and maintainability, and explaining the reasoning." },
      { title: "Development process", body: "Branching, environments, CI, definitions of done: lightweight and suited to your team's size." },
      { title: "Release strategy", body: "A repeatable path from development to staging to production, with a plan for rolling back." },
      { title: "Mentoring and hiring", body: "Helping developers grow, and helping you assess candidates and agencies." },
    ],
  },
  excluded: {
    heading: "What this isn't",
    items: [
      "A full-time role. It's a defined number of days or hours a month, agreed upfront.",
      "A replacement for your development team. I lead and contribute; delivery still needs developers.",
      "People management in the HR sense: performance reviews, contracts and pay stay with you.",
    ],
  },
  deliverables: {
    heading: "What you can expect",
    items: [
      "Regular check-ins with you and the team, at a rhythm we agree",
      "Written decisions on architecture and priorities, kept where the team can find them",
      "Reviewed pull requests and an agreed review standard",
      "A documented release process and an incident checklist",
      "A prioritized technical-debt list, revisited as the business changes",
    ],
  },
  experience: {
    heading: "What this is based on",
    body: "Since 2021 I've led development for a group of four ticketing and travel brands. It's a lead role, not just a senior developer one.",
    points: [
      "I own technical direction across the storefronts, backends and infrastructure.",
      "I run the release workflow across development, staging and production.",
      "I review and coordinate other developers' work.",
      "I work daily with product, operations, design and SEO specialists to turn commercial requirements into shipped software.",
      "I founded and built Tracefox, so I've made every technical and product trade-off myself.",
    ],
  },
  scenarios: {
    heading: "Typical arrangements",
    items: [
      {
        title: "Seed-stage SaaS with two developers",
        body: "A weekly architecture and planning session, reviews on the riskiest pull requests, and an agreed release process. Hands-on work on billing and infrastructure.",
      },
      {
        title: "A founder whose agency built the MVP",
        body: "An independent technical voice: reviewing the agency's work, deciding what to bring in-house, and helping hire the first developer.",
      },
      {
        title: "An agency's internal team",
        body: "Technical lead for a complex client account: setting the architecture, reviewing the team's work and handling the hardest integrations myself.",
      },
    ],
  },
  process: {
    heading: "How it starts",
    steps: [
      { title: "Conversation", body: "Where the product and team are, and what isn't working." },
      { title: "Two-week ramp-up", body: "Read the code, meet the team, review the roadmap and recent incidents." },
      { title: "First recommendations", body: "A short written assessment and the first three things to change." },
      { title: "Monthly rhythm", body: "Ongoing leadership within the agreed capacity, reviewed every quarter." },
    ],
  },
  faq: [
    {
      q: "How many hours does this take?",
      a: "It depends on the team and the stage. Most arrangements are a fixed number of days a month, set after the first conversation and adjusted as you go.",
    },
    {
      q: "Do you also write code?",
      a: "Yes. Staying hands-on keeps my decisions grounded. I usually take the riskiest parts: payments, infrastructure and integrations.",
    },
    {
      q: "Can you help us hire a full-time lead later?",
      a: "Yes. Part of the role can be defining the position, interviewing candidates and handing over to them.",
    },
    {
      q: "What stacks do you lead?",
      a: "Mainly Next.js, Node.js, Laravel, Nuxt and Strapi on PostgreSQL, MySQL and Redis. The leadership practices carry over to other stacks, but I'll be clear about where my hands-on depth is.",
    },
  ],
  caseStudies: ["visitfootball", "tracefox"],
  related: ["for-founders", "agencies", "website-maintenance"],
  reviews: ["1-upwork-portfolio"],
  closing: {
    heading: "Need technical leadership, part-time?",
    body: "Tell me about the product, the team and what's slowing you down. I'll reply with whether a fractional arrangement makes sense, and what it might look like.",
  },
  fr: {
    name: "Lead technique à temps partagé",
    summary:
      "Un leadership technique à temps partiel pour les équipes sans ingénieur senior aux commandes : décisions d'architecture, revue de code, process de release, et du code là où ça compte.",
  },
};
