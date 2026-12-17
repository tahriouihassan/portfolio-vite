/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG: identity, contact details, availability and
 *  analytics. Edit here; every page reads from this file.
 *  Services and pricing live in src/data/services/.
 *  See PORTFOLIO-CONTENT.md for the full guide.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * Contact details. The site uses Gmail for now. To switch to the
 * custom-domain mailbox once it exists, change `email` to
 * "hassan@tahrioui.me" (send a test message first) and, for form
 * messages, replace `web3formsKey` too (see below).
 */
export const CONTACT = {
  email: "tahrioui.hsn@gmail.com",
  /** Calendly booking link used by every "Book a call" button. */
  bookingUrl: "https://calendly.com/tahrioui-hsn/30min",
  /** Length of the intro call, shown on buttons ("Book a 30-minute call"). */
  callMinutes: 30,
  /**
   * Web3Forms access key. Form messages go to the inbox this key was
   * created with (currently tahrioui.hsn@gmail.com), NOT to `email` above:
   * changing `email` alone does not move them. To deliver to another
   * address, create a new key for it at web3forms.com and paste it here.
   * Public, send-only by design (it can only email you), not a secret.
   */
  web3formsKey: "eeebe9cc-f5bb-4262-8c77-7af020fa87fd",
  /** WhatsApp number, digits only (used for wa.me links). Set "" to hide. */
  whatsapp: "212687904064",
} as const;

export const SITE = {
  /** Full name, used in titles, schema, footer. */
  name: "Hassan Tahrioui",
  givenName: "Hassan",
  familyName: "Tahrioui",
  /** Monogram shown in the header and footer. */
  monogram: "HT",
  /** Short professional title, used in schema and default titles. */
  role: "Senior Full-Stack Engineer & Technical Lead",
  /** Default meta title (per-page titles override this). */
  title: "Hassan Tahrioui | Senior Full-Stack Engineer, Laravel & Next.js",
  /** Default meta description. */
  description:
    "Senior full-stack engineer and technical lead for Laravel, Next.js and Node.js. I take over existing apps, support agencies, build SaaS products and fix checkouts.",
  /** Production URL (no trailing slash). Also set in astro.config.mjs. */
  url: "https://www.tahrioui.me",
  email: CONTACT.email,
  /** Where you're based. */
  location: "Morocco",
  /** Shown wherever working hours come up. */
  timezone: "UTC+1, aligned with Central European working hours",
  /** Years of experience used across the site. Keep in sync with the resume. */
  experienceYears: "9+",
  /** Downloadable resume, generated from /resume/ by `npm run resume:pdf`. */
  resumePdf: "/Hassan-Tahrioui-Resume.pdf",
} as const;

/**
 * Availability shown in the hero, the contact page and the agency page.
 * Set `status` to "limited" or "unavailable" when you're fully booked; the
 * badge colour and text follow. Avoid dates or hours you can't commit to.
 */
export const AVAILABILITY = {
  status: "available" as "available" | "limited" | "unavailable",
  label: {
    available: "Available for select freelance projects and agency partnerships",
    limited: "Limited availability: booking new work a few weeks out",
    unavailable: "Fully booked at the moment; happy to talk about later work",
  },
  /** Short version for tight spaces (header menu, contact sidebar). */
  short: {
    available: "Available for new work",
    limited: "Limited availability",
    unavailable: "Currently booked",
  },
  /** French labels (the /fr pages). */
  fr: {
    available: "Disponible pour quelques missions freelance et partenariats d'agence",
    limited: "Disponibilité limitée : nouvelles missions dans quelques semaines",
    unavailable: "Complet pour le moment ; parlons de vos besoins à venir",
  },
};

/**
 * Analytics. Nothing is loaded unless a provider is configured, and
 * cookie-based providers (GA4) only load after the visitor accepts.
 * See CONVERSION-TRACKING.md.
 */
export const ANALYTICS = {
  /** Google Analytics 4 measurement ID. "" disables GA4 entirely. */
  ga4Id: "G-XZ86LZ27VZ",
  /**
   * Ask before loading GA4 (it sets cookies). Keep this on: most target
   * markets are in the EU/UK, where consent is required.
   */
  requireConsent: true,
  /** Optional cookieless providers; they need no consent banner. */
  plausibleDomain: "", // e.g. "tahrioui.me"
  umamiWebsiteId: "", // e.g. "4f1c…" from cloud.umami.is
  umamiSrc: "https://cloud.umami.is/script.js",
  /**
   * Where campaign attribution (utm_*) is kept between pages:
   * "session" = this browser tab only; "local" = 30 days on this device.
   */
  attributionStorage: "session" as "session" | "local",
  /** Log every event to the browser console (also on in `npm run dev`). */
  debug: false,
};

/**
 * Social / profile links. `icon` maps to a name in src/components/Icon.astro.
 * `primary` profiles appear on the resume and contact page; all of them
 * appear in the footer and in the Person schema's sameAs.
 */
export const SOCIALS = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/tahrioui-hsn/", icon: "linkedin", primary: true },
  { name: "GitHub", url: "https://github.com/tahriouihsn", icon: "github", primary: true },
  { name: "Upwork", url: "https://www.upwork.com/freelancers/tahriouihsn", icon: "upwork", primary: true },
  { name: "X (Twitter)", url: "https://x.com/tahrioui_hassan", icon: "twitter", primary: false },
  { name: "Instagram", url: "https://www.instagram.com/tahrioui.hassan/", icon: "instagram", primary: false },
] as const;

export const social = (icon: (typeof SOCIALS)[number]["icon"]) => SOCIALS.find((s) => s.icon === icon)!;

/** Verified proof points. Only figures you can back up. */
export const PROOF = {
  /** Upwork Job Success Score (checked 17 Dec 2026). Set null to hide. */
  upworkJss: 100 as number | null,
  /** Brands in the VisitFootball group you lead development for. */
  brandsLed: 4,
  /** Year you started leading development at the VisitFootball group. */
  leadSince: 2021,
};

/**
 * Markets you serve remotely, used as `areaServed` in the Service schema.
 * These are client locations, not offices: edit freely.
 */
export const MARKETS = [
  "Netherlands",
  "Belgium",
  "United Kingdom",
  "Germany",
  "Switzerland",
  "Denmark",
  "Sweden",
  "Norway",
  "United States",
  "Canada",
  "Morocco",
];

/** Public sites of products and platforms referenced across the site. */
export const LINKS = {
  tracefox: "https://tracefox.co",
  visitfootball: "https://www.visitfootball.com",
  voetbaltrips: "https://www.voetbaltrips.com",
  voetbaltickets: "https://www.voetbaltickets.nl",
  trustedseats: "https://www.trustedseats.com",
} as const;
