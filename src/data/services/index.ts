/**
 * Service pages registry. Each file in this folder is one page at /<slug>/.
 * Add a page: create a file like the others, then list it here.
 */
import type { ServicePage } from "./types";
import { laravelDeveloper } from "./laravel-developer";
import { nextjsDeveloper } from "./nextjs-developer";
import { laravelRescue } from "./laravel-rescue";
import { websiteMaintenance } from "./website-maintenance";
import { checkoutAudit } from "./checkout-audit";
import { nextjsPerformance } from "./nextjs-performance";
import { fractionalTechnicalLead } from "./fractional-technical-lead";

export type { ServicePage };

export const SERVICE_PAGES: ServicePage[] = [
  laravelDeveloper,
  nextjsDeveloper,
  laravelRescue,
  websiteMaintenance,
  checkoutAudit,
  nextjsPerformance,
  fractionalTechnicalLead,
].sort((a, b) => a.order - b.order);

export const serviceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);

/** Audience landing pages that can appear in "related" lists. */
export const AUDIENCE_PAGES = {
  agencies: {
    href: "/agencies/",
    name: "Development support for agencies",
    summary: "Extra senior capacity for client projects, existing applications and maintenance, white-label if you need it.",
    icon: "users",
    fr: {
      name: "Renfort de développement pour agences",
      summary: "Une capacité senior en plus pour vos projets clients, applications existantes et maintenance, en marque blanche si besoin.",
    },
  },
  "for-founders": {
    href: "/for-founders/",
    name: "Technical partner for SaaS founders",
    summary: "From reviewing an MVP to billing, infrastructure and technical decisions, starting with an assessment.",
    icon: "rocket",
    fr: {
      name: "Partenaire technique pour fondateurs SaaS",
      summary: "De la revue d'un MVP à la facturation, l'infrastructure et les décisions techniques, en commençant par un audit.",
    },
  },
} as const;

export interface RelatedLink {
  href: string;
  name: string;
  summary: string;
  icon: string;
}

/** Resolve a slug from a `related` list into a link card (French names where available). */
export function resolveRelated(slug: string, locale: "en" | "fr" = "en"): RelatedLink | null {
  if (slug in AUDIENCE_PAGES) {
    const a = AUDIENCE_PAGES[slug as keyof typeof AUDIENCE_PAGES];
    const l = locale === "fr" ? a.fr : a;
    return { href: a.href, name: l.name, summary: l.summary, icon: a.icon };
  }
  const s = serviceBySlug(slug);
  if (!s) return null;
  const l = locale === "fr" ? s.fr : s;
  return { href: `/${s.slug}/`, name: l.name, summary: l.summary, icon: s.icon };
}

export const SERVICE_GROUPS: Record<ServicePage["group"], { title: string; fr: string; blurb: string; blurbFr: string }> = {
  build: {
    title: "Build",
    fr: "Construire",
    blurb: "New features and applications in Laravel and Next.js.",
    blurbFr: "Nouvelles fonctionnalités et applications en Laravel et Next.js.",
  },
  fix: {
    title: "Fix and take over",
    fr: "Corriger et reprendre",
    blurb: "When something is broken, slow or nobody understands it any more.",
    blurbFr: "Quand quelque chose est cassé, lent, ou que plus personne ne le comprend.",
  },
  run: {
    title: "Keep it running",
    fr: "Maintenir",
    blurb: "Ongoing care for applications that are live and earning.",
    blurbFr: "Un suivi régulier pour les applications en production.",
  },
  lead: {
    title: "Lead",
    fr: "Diriger",
    blurb: "Technical decisions and direction, part-time.",
    blurbFr: "Les décisions et la direction techniques, à temps partiel.",
  },
};
