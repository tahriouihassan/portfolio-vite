/**
 * Contact form options. `?service=<key or alias>` on /contact/ preselects
 * the engagement type, so every CTA can say where the visitor came from:
 *   /contact/?service=agency          /contact/?service=laravel-rescue
 *   /contact/?service=checkout-audit  /contact/?service=maintenance
 */

type L = { en: string; fr: string };

export interface EngagementOption {
  key: string;
  label: L;
  /** Other ?service= values that select this option. */
  aliases?: string[];
  /** Hide the budget question (e.g. for job opportunities). */
  hideBudget?: boolean;
}

export const ENGAGEMENT_OPTIONS: EngagementOption[] = [
  { key: "agency", label: { en: "Agency partnership", fr: "Partenariat d'agence" }, aliases: ["agencies", "white-label"] },
  {
    key: "existing-app",
    label: { en: "Existing application support", fr: "Support d'une application existante" },
    aliases: ["laravel-rescue", "rescue", "maintenance", "website-maintenance", "project"],
  },
  { key: "laravel", label: { en: "Laravel development", fr: "Développement Laravel" }, aliases: ["laravel-developer"] },
  {
    key: "nextjs",
    label: { en: "Next.js development", fr: "Développement Next.js" },
    aliases: ["nextjs-developer", "nextjs-performance", "performance"],
  },
  {
    key: "saas",
    label: { en: "SaaS development", fr: "Développement SaaS" },
    aliases: ["founders", "for-founders", "technical-assessment", "assessment"],
  },
  { key: "checkout-audit", label: { en: "Checkout audit", fr: "Audit de checkout" }, aliases: ["checkout"] },
  {
    key: "technical-leadership",
    label: { en: "Technical leadership", fr: "Leadership technique" },
    aliases: ["fractional-technical-lead", "fractional", "leadership"],
  },
  {
    key: "full-time",
    label: { en: "Full-time opportunity", fr: "Opportunité à temps plein" },
    aliases: ["role", "job", "hiring"],
    hideBudget: true,
  },
  { key: "other", label: { en: "Other", fr: "Autre" } },
];

export const BUDGET_OPTIONS: L[] = [
  { en: "Under $1,000", fr: "Moins de 1 000 $" },
  { en: "$1,000 – $5,000", fr: "1 000 – 5 000 $" },
  { en: "$5,000 – $10,000", fr: "5 000 – 10 000 $" },
  { en: "$10,000+", fr: "10 000 $ et plus" },
  { en: "Monthly retainer", fr: "Forfait mensuel" },
  { en: "Not sure yet", fr: "Je ne sais pas encore" },
];

export const START_OPTIONS: L[] = [
  { en: "As soon as possible", fr: "Dès que possible" },
  { en: "Within a month", fr: "D'ici un mois" },
  { en: "In 1–3 months", fr: "Dans 1 à 3 mois" },
  { en: "Just exploring", fr: "Je me renseigne" },
];

/** Map of every accepted ?service= value to an option key (used client-side). */
export const SERVICE_PRESETS: Record<string, string> = Object.fromEntries(
  ENGAGEMENT_OPTIONS.flatMap((o) => [[o.key, o.key], ...(o.aliases ?? []).map((a) => [a, o.key])])
);
