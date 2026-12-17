/**
 * Copy for /agencies/: the page sent to agency owners from outreach.
 * Written for agency owners, technical directors and delivery managers.
 */
export const AGENCIES = {
  seo: {
    title: "Freelance Laravel & Next.js Developer for Agencies",
    description:
      "Senior Laravel and Next.js capacity for digital agencies: client builds, existing applications, maintenance and integrations. White-label available, European hours.",
  },
  hero: {
    eyebrow: "For digital agencies",
    h1: "Extra senior development capacity for your agency.",
    lead: "I help digital agencies deliver client projects, maintain existing applications and handle complex development work without the overhead of another full-time hire.",
    primary: "Discuss your development needs",
    secondary: "See relevant projects",
    facts: [
      { icon: "code", text: "Laravel, Next.js, Node.js, Nuxt and Strapi" },
      { icon: "clock", text: "Morocco, UTC+1: your working hours" },
      { icon: "shield", text: "White-label and NDA available, subject to agreement" },
      { icon: "check", text: "Happy to start with one small paid ticket" },
    ],
  },
  problems: {
    eyebrow: "Sound familiar?",
    heading: "Agencies usually bring me in when…",
    // Short prompt shown right under the list.
    cta: {
      heading: "One of these on your plate right now?",
      body: "Send me the ticket or a few lines about the project. I'll tell you how I'd approach it and whether it makes a good first piece of work.",
      label: "Send me the details",
    },
    items: [
      { title: "There are more projects than developers", body: "The pipeline is good news until it reaches a team that's already at capacity." },
      { title: "A client deadline is getting close", body: "The scope grew, the date didn't, and the team needs another experienced pair of hands now." },
      { title: "Your developers are unavailable", body: "Someone left, is on leave or is tied up on another account, and the work can't wait." },
      { title: "A difficult codebase nobody wants to own", body: "An inherited client application that breaks when anyone touches it." },
      { title: "A client wants a complex integration", body: "Payments, a partner API, an ERP or a migration your team hasn't done before." },
      { title: "Support work is eating senior time", body: "Maintenance tickets keep pulling your best developers away from new projects." },
      { title: "You need specialized Laravel or Next.js experience", body: "Someone who's run these frameworks in production, not just read about them." },
    ],
  },
  capabilities: {
    eyebrow: "Capabilities",
    heading: "What I can take off your plate",
    groups: [
      {
        title: "Build",
        items: [
          { title: "Full-stack development", body: "Features end to end: database, API and interface, in one pair of hands." },
          { title: "Backend and API development", body: "REST APIs, authentication, queues, scheduled jobs and integrations." },
          { title: "Laravel applications", body: "New builds and existing apps, from small features to major upgrades.", href: "/laravel-developer/" },
          { title: "Next.js applications", body: "Server-rendered storefronts, marketing sites and dashboards, with technical SEO.", href: "/nextjs-developer/" },
          { title: "E-commerce development", body: "Carts, checkouts, order workflows, invoices and transactional email." },
          { title: "Payment integration", body: "Stripe, Mollie and other providers, with webhooks handled safely." },
        ],
      },
      {
        title: "Rescue and maintain",
        items: [
          { title: "Existing application rescue", body: "Taking over a codebase from a developer or agency that's no longer around.", href: "/laravel-rescue/" },
          { title: "Bug fixing", body: "Reproducing, fixing and preventing the issues your client keeps reporting." },
          { title: "Application maintenance", body: "Updates, monitoring and small changes on a monthly basis.", href: "/website-maintenance/" },
        ],
      },
      {
        title: "Advise and operate",
        items: [
          { title: "Technical consultation", body: "A second opinion on architecture, estimates or a client's technical request." },
          { title: "Deployment and infrastructure", body: "Vercel, DigitalOcean, Railway, Nginx and Cloudflare, with CI and a release process." },
        ],
      },
    ],
  },
  integration: {
    eyebrow: "Working together",
    heading: "I fit into the way your team already works",
    lead: "No new tools, no parallel process. I work in your repositories and your project management, and I follow your standards.",
    flow: ["Ticket", "Branch", "Pull request", "Review", "Staging", "Release"],
    items: [
      { title: "Your repositories", body: "I work in your Git repositories and your branch strategy, from day one." },
      { title: "GitHub workflows", body: "Pull requests, checks and CI as your team runs them." },
      { title: "Reviewable pull requests", body: "Small, described and ready to review, never a surprise mega-merge." },
      { title: "Code reviews, both ways", body: "Your team reviews my work; I'm happy to review theirs." },
      { title: "Staging first", body: "Changes are tested on staging before they reach your client's production." },
      { title: "Your coding standards", body: "Your conventions, linting and structure, not mine." },
      { title: "Your project tools", body: "Tickets, boards and documentation in whatever your team already uses." },
      { title: "Asynchronous by default", body: "Clear written updates and questions, with calls when they're quicker." },
      { title: "Regular progress updates", body: "Short status updates at a rhythm you choose, so nobody has to chase." },
    ],
    whiteLabel:
      "White-label collaboration and NDAs are available, subject to agreement. I can work with your clients as part of your team, or stay behind the scenes and only talk to you.",
  },
  engagements: {
    eyebrow: "Engagement options",
    heading: "Start small or reserve capacity",
    lead: "Most agency partnerships start with one well-defined ticket. If it works, we agree something more regular.",
    billingLabel: "Billing",
  },
  experience: {
    eyebrow: "Relevant experience",
    heading: "Used to Dutch and international teams",
    body: "Since 2021 I've led development for a group of football ticketing and travel brands: Dutch-market platforms (Voetbaltrips and Voetbaltickets.nl), an international one (VisitFootball) and TrustedSeats, localized for seven European markets. I work daily with product, operations, design and SEO specialists, run releases across development, staging and production, and review other developers' work.",
    points: [
      "Earlier, I built client websites full-stack at a web development agency, so I know agency delivery from the inside.",
      "Tracefox, my own SaaS, is built for agencies that look after many client stores.",
      "100% Job Success Score across my freelance projects on Upwork.",
    ],
  },
  work: {
    eyebrow: "Case studies",
    heading: "Relevant projects",
  },
  faq: [
    {
      q: "Can you work directly with our developers?",
      a: "Yes. I'm used to working inside a team: picking up tickets, reviewing pull requests and pairing on tricky parts. In my current lead role I review and coordinate other developers' work every week.",
    },
    {
      q: "Can you maintain an existing Laravel application?",
      a: "Yes. For an unfamiliar or fragile codebase I'd suggest a short assessment first, so we both know what we're dealing with before I commit to estimates.",
    },
    {
      q: "Can you work under our agency's brand?",
      a: "Yes, white-label work is possible, subject to agreement. I can talk to your client as part of your team, or stay behind the scenes and only work with you. We'd agree on that upfront, along with an NDA if you need one.",
    },
    {
      q: "Can you join our project management workflow?",
      a: "Yes. I'll use your ticketing, communication and documentation tools rather than introduce my own.",
    },
    {
      q: "Are you available for ongoing collaboration?",
      a: "Yes, that's the arrangement I prefer. Current availability is shown at the top of this page; if I'm booked, I'll tell you when I can start rather than overcommit.",
    },
    {
      q: "What time zone do you work in?",
      a: "Morocco, UTC+1. That's the same time as Amsterdam, Brussels or Berlin in winter and one hour behind in summer, and the same as London in summer. My afternoons overlap with US East Coast mornings.",
    },
    {
      q: "Can we start with a small paid assignment?",
      a: "Yes, and I'd recommend it. A well-defined ticket from your backlog or a short code review is a low-risk way to see how I work before committing to more.",
    },
    {
      q: "How do you handle estimates and invoicing?",
      a: "Fixed-scope work gets a written estimate before I start. Ongoing work is billed monthly for the capacity you reserve, with a summary of what was done. Payment terms and currency are agreed upfront.",
    },
  ],
  closing: {
    heading: "Have something in your backlog I could help with?",
    body: "Send me a short description: the client's stack, what needs doing and roughly when. If it's a fit, I'll suggest a small first ticket so you can see how I work.",
  },
};
