/**
 * English UI copy for pages that exist in both languages (home, services
 * hub, work, case studies, about, contact, privacy) plus the shared chrome
 * (header, footer, form, consent). French (fr.ts) is typed against this
 * object, so every key added here must be translated there too.
 *
 * English-only pages (agencies, founders, service pages, resume) keep their
 * copy next to their data in src/data/ and src/pages/.
 *
 * Strings ending in `Html` are rendered with set:html: keep them to inline
 * markup only (links, emphasis), never user input.
 */

export const en = {
  skip: "Skip to content",
  langSwitch: { label: "FR", aria: "Version française" },
  home: "Home",

  nav: [
    { label: "Work", href: "/projects/" },
    { label: "Services", href: "/services/" },
    { label: "For agencies", href: "/agencies/" },
    { label: "About", href: "/about/" },
    { label: "Resume", href: "/resume/" },
    { label: "Contact", href: "/contact/" },
  ],
  header: {
    book: "Book a call",
    // Mobile header button: must stay short to fit next to the name.
    bookShort: "Book a call",
    menu: "Menu",
    close: "Close",
    navLabel: "Main",
    message: "Send a message",
  },
  contactHref: "/contact/",
  resumeHref: "/resume/",

  meta: {
    home: {
      title: "",
      description:
        "Senior full-stack engineer and technical lead for Laravel, Next.js and Node.js. I take over existing apps, support agencies, build SaaS products and fix checkouts.",
    },
    services: {
      title: "Laravel & Next.js Development Services",
      description:
        "Laravel and Next.js development, application rescue, maintenance, checkout and performance audits, and part-time technical leadership from a senior engineer.",
    },
    about: {
      title: "About: Senior Full-Stack Engineer & Technical Lead",
      description:
        "Hassan Tahrioui, senior full-stack engineer and technical lead in Morocco: 9+ years of commercial software, leading development for European e-commerce brands.",
    },
    contact: {
      title: "Contact: Discuss a Project or Book a Call",
      description:
        "Tell me about your project, your agency's backlog or a senior role. Send a message, book a 30-minute call, or reach me by email, WhatsApp or LinkedIn.",
    },
    projects: {
      title: "Work and Case Studies",
      description:
        "Case studies with the context, my role, the architecture and the trade-offs: a multi-brand ticketing platform I lead, Tracefox (a SaaS I built solo) and OpenMatch.",
    },
  },

  /* ── Homepage ─────────────────────────────────────────────── */
  hero: {
    h1: "Senior full-stack engineer for the software your business depends on.",
    lead: "I take over existing Laravel, Next.js and Node.js applications, add senior capacity to agency teams, fix checkout and payment problems and lead technical decisions.",
    sub: "Since 2021 I've led development for the VisitFootball group's four ticketing and travel brands, working with Dutch and European teams. I also build products of my own, including Tracefox.",
    ctaPrimary: "Discuss a project",
    ctaSecondary: "Explore my work",
    facts: ["Based in Morocco", "Remote, worldwide", "European working hours", "Independent consultant"],
    shots: {
      visitfootball: { label: "VisitFootball", sub: "Lead developer since 2021" },
      tracefox: { label: "Tracefox", sub: "Founder, built solo" },
    },
    // Lets visitors jump straight to the page written for them.
    router: {
      label: "Start where it fits",
      items: [
        { label: "I run an agency", href: "/agencies/" },
        { label: "I'm a SaaS founder", href: "/for-founders/" },
        { label: "My Laravel app needs help", href: "/laravel-rescue/" },
        { label: "I'm hiring", href: "/resume/" },
      ],
    },
  },

  proof: {
    heading: "Platforms I lead or built",
    groups: [
      {
        label: "VisitFootball group: I lead development",
        names: ["VisitFootball", "Voetbaltrips", "Voetbaltickets.nl", "TrustedSeats"],
        href: "/projects/visitfootball/",
      },
      { label: "My own SaaS, built solo", names: ["Tracefox"], href: "/projects/tracefox/" },
    ],
    stats: [
      { value: "9+ years", label: "building commercial web software" },
      { value: "4 brands", label: "in the group I lead development for" },
      { value: "Since 2021", label: "working with Dutch and European teams" },
      { value: "100%", label: "Job Success Score on Upwork" },
    ],
  },

  help: {
    eyebrow: "Services",
    heading: "Where I can help",
    sub: "Most of my work starts with a specific problem. These are the ones I'm brought in for most often.",
    all: "All services",
    items: [
      {
        icon: "lifebuoy",
        title: "Existing application development",
        body: "Taking ownership of existing Laravel, Next.js and Node.js applications: understanding what's there, fixing what's broken and shipping new features without breaking the rest.",
        signals: ["The previous developer left", "Bugs keep coming back", "Nobody wants to touch the code"],
        links: [
          { label: "Laravel rescue", href: "/laravel-rescue/" },
          { label: "Ongoing maintenance", href: "/website-maintenance/" },
        ],
      },
      {
        icon: "users",
        title: "Agency development support",
        body: "Senior engineering capacity for agencies facing client deadlines, growing backlogs or integrations their team hasn't built before. White-label if you need it.",
        signals: ["Too many projects, not enough developers", "A complex client integration", "Maintenance eating senior time"],
        links: [{ label: "Working with agencies", href: "/agencies/" }],
      },
      {
        icon: "rocket",
        title: "SaaS development",
        body: "Architecture, subscriptions, dashboards, integrations, deployment and the steady improvement after launch. I've built and run my own.",
        links: [{ label: "For SaaS founders", href: "/for-founders/" }],
      },
      {
        icon: "cart",
        title: "E-commerce and payments",
        body: "Checkout flows, payment providers, webhooks, order workflows, and the troubleshooting when transactions go missing.",
        links: [{ label: "Checkout audit", href: "/checkout-audit/" }],
      },
      {
        icon: "server",
        title: "Production troubleshooting",
        body: "Slow pages, database problems, failed deployments and stuck background workers. I find the cause, fix it and make it less likely to happen again.",
        links: [{ label: "Next.js performance", href: "/nextjs-performance/" }],
      },
      {
        icon: "compass",
        title: "Technical leadership",
        body: "Architecture reviews, technical planning, code review, release processes and coordinating developers.",
        links: [{ label: "Fractional technical lead", href: "/fractional-technical-lead/" }],
      },
    ],
  },

  work: {
    eyebrow: "Selected work",
    heading: "Products I've led and built",
    sub: "A team platform I lead, a SaaS I built alone, and a product I built for an employer. Each case study covers the problem, my role and the trade-offs.",
    problem: "The problem",
    delivered: "What I did",
    outcome: "Outcome",
    all: "All work",
  },

  agencies: {
    eyebrow: "For digital agencies",
    heading: "Need another senior developer on your team?",
    body: "I work with agencies that need experienced development support for client projects, existing applications and ongoing maintenance. I can join your existing workflow, communicate with your team and take responsibility for delivery.",
    points: [
      "White-label collaboration under your agency's name",
      "Ongoing capacity, reserved monthly",
      "Maintenance of existing client codebases",
      "Full overlap with European working hours",
      "Flexible: from one ticket to a long-term partnership",
      "Direct contact with the developer doing the work",
    ],
    cta: "Explore agency partnerships",
    secondary: "Start a conversation",
  },

  engagements: {
    eyebrow: "Engagements",
    heading: "How we can work together",
    sub: "Four ways to start, depending on what you need. Every engagement begins with a short conversation.",
    bestFor: "Best for",
    pricingNote:
      "Projects and reviews are quoted at a fixed price once the scope is clear. Ongoing work is billed monthly for the capacity you reserve.",
  },

  reviews: {
    eyebrow: "Client feedback",
    heading: "What clients say",
    subBefore: "Reviews from freelance projects on",
    subLink: "Upwork",
    subAfter: ", where I hold a 100% Job Success Score.",
    verified: "Verified review on Upwork",
  },

  aboutPreview: {
    eyebrow: "About",
    heading: "A bit about me",
    paragraphs: [
      "I'm a full-stack developer who grew into technical leadership. I started out building e-commerce sites, an ERP and client websites, mostly in Laravel and Vue. Since 2021 I've led development for a group of football ticketing and travel brands, working remotely with Dutch and European colleagues in product, operations, design and SEO.",
      "I like owning things end to end: the architecture call, the code, the release and the question of why production is slow today. That's also why I build products of my own. Tracefox, a checkout-testing SaaS, is mine from the first line of code to the billing page.",
    ],
    cta: "More about me",
    resume: "View resume",
  },

  cta: {
    heading: "Have a project that needs experienced development support?",
    sub: "Tell me what you're working on, what's getting in the way and where you need help. I'll give you an honest assessment of how I can contribute.",
    book: "Book a 30-minute call",
    message: "Send me a message",
    orEmail: "Or email me at",
  },

  /* ── Shared bits ──────────────────────────────────────────── */
  readCaseStudy: "Read the case study",
  visit: "Visit",
  stage: {
    live: "Live",
    "in-development": "In development",
    prototype: "Prototype",
    offline: "No longer online",
  },

  footer: {
    blurb: "Senior full-stack engineer and technical lead. I build, take over and lead web applications for agencies, founders and product teams.",
    services: "Services",
    explore: "Explore",
    contact: "Contact",
    book: "Book a call",
    whatsapp: "WhatsApp",
    rights: "All rights reserved.",
    privacy: "Privacy policy",
    cookies: "Cookie settings",
    location: "Morocco · Remote, working with European teams",
    insights: "Insights",
  },

  consent: {
    text: "I use Google Analytics to see which pages are useful. It sets cookies, so it only runs if you agree.",
    accept: "Allow analytics",
    decline: "No thanks",
    privacy: "Privacy policy",
    label: "Analytics consent",
  },

  form: {
    name: "Name",
    namePh: "Your name",
    email: "Email",
    emailPh: "you@company.com",
    company: "Company",
    companyPh: "Company or agency name",
    engagement: "What can I help with?",
    engagementPh: "Choose one",
    budget: "Estimated budget",
    budgetPh: "Choose a range",
    start: "Preferred start",
    startPh: "Choose one",
    message: "Message",
    messagePh: "What are you working on, and where do you need help? Links to the site or repository are welcome.",
    optional: "optional",
    send: "Send message",
    sending: "Sending…",
    privacyHtml: `Your details are only used to reply to you. See the <a href="/privacy/" class="link-quiet">privacy policy</a>.`,
    errors: {
      summary: "Please check the highlighted fields.",
      nameRequired: "Please enter your name.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "That email address doesn't look right. Please check it.",
      messageRequired: "Please tell me a little about what you need.",
      messageShort: "Could you add a bit more detail? A couple of sentences is enough.",
      tooFast: "That was quick. Please check your message, then press send again.",
      duplicate: "You've already sent this message. I'll reply by email.",
      rateLimited: "You've sent several messages in a short time. Please wait a few minutes, or email me directly at",
      server: "Your message couldn't be sent. Please try again, or email me directly at",
      network: "I couldn't reach the form service. Check your connection and try again, or email me directly at",
    },
    okTitle: "Thanks, your message is on its way.",
    okBody: "I read every message myself and will reply by email. If it's time-sensitive, you can also book a call now.",
  },

  /* ── Services hub ─────────────────────────────────────────── */
  servicesPage: {
    eyebrow: "Services",
    h1: "Senior engineering for products that have to work",
    intro:
      "I work with agencies, SaaS founders and product companies whose Laravel or Next.js application has become important enough that mistakes are expensive. You get one senior engineer who can make the architecture call, write the code and own it in production.",
    groupsHeading: "Services",
    audiencesHeading: "Pages written for you",
    audiences: [
      {
        href: "/agencies/",
        title: "Digital agencies",
        body: "Extra senior capacity for client projects, existing applications and maintenance, white-label if you need it.",
      },
      {
        href: "/for-founders/",
        title: "SaaS founders",
        body: "A technical partner for your MVP, billing, infrastructure and decisions, starting with an assessment.",
      },
    ],
    view: "View service",
    process: {
      heading: "What happens after you get in touch",
      steps: [
        {
          title: "Intro call",
          body: "30 minutes on what you're building, what isn't working and the constraints you have. If I'm not the right fit, I'll tell you.",
        },
        {
          title: "Written proposal",
          body: "Scope, approach, risks and cost in writing, so you can compare it and share it with your team.",
        },
        {
          title: "Work in the open",
          body: "Regular progress updates, with code in your repositories and infrastructure in your accounts from day one.",
        },
        {
          title: "Handover or ongoing support",
          body: "Documentation and a clean handover at the end, or a retainer if you want me to stay involved.",
        },
      ],
    },
    pricing: {
      heading: "How pricing works",
      body: "Every engagement is priced for its scope. Assessments, audits and well-defined projects get a fixed price before I start. Ongoing work is a monthly arrangement for reserved capacity. Larger builds are estimated after a scoping call, and you'll see the estimate in writing first.",
    },
    ctaHeading: "Not sure which service fits?",
    ctaSub: "Describe the situation in a few sentences. I'll tell you what I'd do first, even if the answer is that you don't need me.",
  },

  /* ── Contact ──────────────────────────────────────────────── */
  contactPage: {
    eyebrow: "Contact",
    h1: "Tell me what you're working on",
    intro:
      "A few sentences is enough: what you're building or maintaining, what's getting in the way, and when you'd like to start. I read every message myself and reply by email.",
    formHeading: "Send a message",
    bookTitle: "Prefer to talk?",
    bookBody: "Pick a time for a 30-minute video call. No preparation needed.",
    book: "Book a 30-minute call",
    direct: "Direct contact",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy email address",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    availability: "Availability",
    timezone: "Morocco (UTC+1): European working hours; my afternoons overlap with US East Coast mornings.",
    nextHeading: "What happens next",
    next: [
      "I reply by email, with questions or a suggested next step.",
      "If it makes sense, we have a short call.",
      "You get a written proposal or estimate before any work starts.",
    ],
  },

  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        q: "What kind of work do you take on?",
        a: "Work on existing Laravel, Next.js and Node.js applications, agency development support, SaaS builds, checkout and payment problems, and part-time technical leadership. If you're unsure, describe the situation and I'll tell you honestly whether I'm the right fit.",
      },
      {
        q: "Are you open to full-time roles?",
        a: "Yes, for the right long-term role with a remote-first team. My resume and case studies are the quickest overview. Email me or book a call to talk.",
      },
      {
        q: "Do you work in my time zone?",
        a: "I'm in Morocco (UTC+1), which lines up with Central European working hours: the same time as Amsterdam or Berlin in winter, one hour behind in summer. My afternoons overlap with US East Coast mornings.",
      },
      {
        q: "How do you price work?",
        a: "Per engagement. Reviews, audits and well-defined projects are quoted at a fixed price once the scope is clear; ongoing work is billed monthly for reserved capacity.",
      },
      {
        q: "Can you take over an existing codebase?",
        a: "Yes. A big part of my work is stabilizing and extending applications other people started, including production troubleshooting.",
      },
      {
        q: "Who owns the code?",
        a: "You do. Code, repositories, servers and accounts are set up in your name or transferred to you, with documentation.",
      },
      {
        q: "Do you sign NDAs?",
        a: "Yes, I'm happy to sign your NDA before we discuss details.",
      },
    ],
  },

  /* ── About ────────────────────────────────────────────────── */
  aboutPage: {
    eyebrow: "About",
    h1: "Hands-on engineer, technical lead, product builder.",
    intro:
      "I'm Hassan Tahrioui, a senior full-stack engineer and technical lead based in Morocco. I've spent 9+ years building commercial web software. Today I lead development for a group of football ticketing and travel brands and run a SaaS product of my own.",
    sections: [
      {
        id: "journey",
        heading: "How I got here",
        paragraphsHtml: [
          "I started as a full-stack developer building things from scratch: an ERP for Audit Action Plus, client websites for a web agency, and e-Coopera's e-commerce site in Laravel and Nuxt. At Inbetween I built <a href=\"/projects/openmatch/\" class=\"link\">OpenMatch</a>, a two-sided job platform with AI-assisted resumes and subscription billing. Alongside that I took on freelance work, mostly through Upwork.",
          "In 2021 I joined the VisitFootball group, which sells football tickets and trips across Europe through four brands. The role grew from development into leading it: I now own technical direction, run the release workflow, review and coordinate other developers' work, and I'm responsible for production. I still write code every week.",
        ],
      },
      {
        id: "remote",
        heading: "Working remotely with European teams",
        paragraphsHtml: [
          "I've worked remotely with Dutch and European colleagues since 2021. Morocco is on UTC+1, the same time as Amsterdam in winter and an hour behind in summer, so my working day overlaps fully with Central European teams.",
          "Most of my communication is written: clear tickets, pull request descriptions, short status updates and decisions recorded where the team can find them. I'll suggest a call when a call is quicker.",
        ],
      },
      {
        id: "products",
        heading: "Why I build my own products",
        paragraphsHtml: [
          "In 2025 I started <a href=\"/projects/tracefox/\" class=\"link\">Tracefox</a>, a SaaS that tests e-commerce checkouts in a real browser on a schedule and reports the step that failed. I built it alone: positioning and pricing, the app, the browser-automation engine, background workers, billing and infrastructure.",
          "Running my own product keeps me honest about trade-offs. Every hour of engineering has to earn its place, every outage is my problem, and every feature has to be explained to someone paying for it. I bring that perspective to client work.",
        ],
      },
    ],
    principlesHeading: "How I make technical decisions",
    principles: [
      { title: "Start from the business outcome", body: "Then choose the simplest architecture that serves it. Clever is a cost." },
      { title: "Treat money and data as irreversible", body: "Payments, data migrations and production changes get the extra care, the tests and the rollback plan." },
      { title: "Make trade-offs explicit", body: "Written down, so the team can see them, question them and revisit them later." },
      { title: "Leave it easier to run", body: "Every system I touch should be easier to deploy, debug and hand over than when I found it." },
    ],
    collaborationHeading: "How I like to work with clients",
    collaboration: [
      "Questions before code, so you don't pay for the wrong thing.",
      "Estimates and risks in writing, and bad news early, not on the deadline.",
      "Small, reviewable changes instead of big-bang releases.",
      "Your code, your accounts, your documentation, from day one.",
      "Direct communication with me, the person doing the work.",
    ],
    glanceHeading: "At a glance",
    glance: [
      { label: "Based in", value: "Morocco, working remotely" },
      { label: "Hours", value: "UTC+1, Central European working day" },
      { label: "Experience", value: "9+ years building commercial web software" },
      { label: "Today", value: "Lead developer, VisitFootball group · Founder, Tracefox" },
      { label: "Languages", value: "Arabic, English, French" },
    ],
    experienceHeading: "Career timeline",
    experienceSub: "Every role has been hands-on. The titles are the ones I held.",
    skillsHeading: "Skills",
    languagesHeading: "Languages",
    languages: "Arabic (native), English (fluent), French (fluent).",
    resumeCta: "View resume",
    resumePdf: "Download PDF",
    elsewhere: "Elsewhere",
  },

  /* ── Work ─────────────────────────────────────────────────── */
  projectsPage: {
    eyebrow: "Work",
    h1: "Case studies and other work",
    intro:
      "Platforms and products I've led or built, from a multi-brand ticketing group to my own SaaS. Each case study explains the context, my exact role and the decisions behind it. Status labels show what's live and what's no longer online.",
    caseStudiesHeading: "Case studies",
    moreHeading: "More work",
    moreSub: "Smaller products, client builds and experiments.",
    earlierHeading: "Earlier projects",
    earlierSub: "Projects I worked on that are no longer online or maintained.",
  },

  caseStudy: {
    back: "All work",
    prev: "Previous case study",
    next: "Next case study",
    more: "More case studies",
    role: "Role",
    period: "Period",
    client: "Client",
    team: "Team",
    status: "Status",
    stack: "Technologies",
    scope: "Scope",
    source: "Source",
    glance: { problem: "The problem", role: "My role", outcome: "Outcome" },
    onThisPage: "On this page",
    facts: "Project facts",
    related: "Related services",
    ctaHeading: "Facing a similar problem?",
    ctaSub: "If your platform has similar moving parts, or your team needs someone who has run one, let's talk.",
    aside: {
      heading: "Facing something similar?",
      body: "A 30-minute call is usually enough to tell whether I can help.",
      message: "Or send a message",
    },
  },

  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved.",
    home: "Go home",
    work: "See my work",
  },
};

export type Copy = typeof en;
