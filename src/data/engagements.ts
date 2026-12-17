/**
 * How people can work with me. Shown on the homepage, the services hub,
 * the agency page and the founders page. Prices come from pricing.ts and
 * stay hidden until enabled there.
 */
import type { PriceKey } from "./pricing";

type L = { en: string; fr: string };

export interface Engagement {
  key: string;
  title: L;
  body: L;
  bestFor: L;
  price?: PriceKey;
  /** Where the card's link goes, and its label. */
  href: string;
  cta: L;
}

/** The four models on the homepage and services hub. */
export const ENGAGEMENTS: Engagement[] = [
  {
    key: "project",
    title: { en: "Fixed-scope project", fr: "Projet au périmètre défini" },
    body: {
      en: "A defined piece of work with an agreed scope, plan and price: a payment integration, a migration, a new feature or an improvement to an existing application.",
      fr: "Un travail défini avec un périmètre, un plan et un prix convenus : une intégration de paiement, une migration, une nouvelle fonctionnalité ou l'amélioration d'une application existante.",
    },
    bestFor: { en: "Well-defined work with a clear finish line", fr: "Un besoin précis avec une fin claire" },
    price: "customDevelopment",
    href: "/contact/?service=existing-app",
    cta: { en: "Describe the project", fr: "Décrire le projet" },
  },
  {
    key: "ongoing",
    title: { en: "Ongoing development", fr: "Développement continu" },
    body: {
      en: "Reserved monthly capacity for businesses and agencies that need dependable senior development every month, without hiring.",
      fr: "Une capacité mensuelle réservée pour les entreprises et les agences qui ont besoin d'un développeur senior fiable chaque mois, sans recruter.",
    },
    bestFor: { en: "Live products and agency backlogs", fr: "Produits en production et backlogs d'agence" },
    price: "developmentRetainer",
    href: "/website-maintenance/",
    cta: { en: "How retainers work", fr: "Fonctionnement" },
  },
  {
    key: "review",
    title: { en: "Technical review", fr: "Revue technique" },
    body: {
      en: "An independent assessment of an existing application, its architecture or its infrastructure, delivered as a written, prioritized plan.",
      fr: "Une évaluation indépendante d'une application existante, de son architecture ou de son infrastructure, livrée sous forme de plan écrit et priorisé.",
    },
    bestFor: { en: "Founders deciding what to do next", fr: "Les fondateurs qui doivent décider de la suite" },
    price: "technicalAssessment",
    href: "/for-founders/#assessment",
    cta: { en: "What's in a review", fr: "Contenu de la revue" },
  },
  {
    key: "role",
    title: { en: "Long-term engineering role", fr: "Poste sur le long terme" },
    body: {
      en: "For product teams looking for a senior full-stack engineer or technical lead. I'm open to the right long-term role with a remote-first team.",
      fr: "Pour les équipes produit qui cherchent un ingénieur full-stack senior ou un lead technique. Je suis ouvert au bon poste sur le long terme, dans une équipe remote-first.",
    },
    bestFor: { en: "Engineering leaders and recruiters", fr: "Responsables techniques et recruteurs" },
    href: "/resume/",
    cta: { en: "View resume", fr: "Voir le CV" },
  },
];

/** Engagement options on the agency page (English only). */
export const AGENCY_ENGAGEMENTS: { title: string; body: string; billing: string; price?: PriceKey }[] = [
  {
    title: "One-off support",
    body: "A specific ticket, bug or integration your team doesn't have time for. A good way to start.",
    billing: "Hourly or fixed price",
    price: "customDevelopment",
  },
  {
    title: "Project-based work",
    body: "A full build or a large feature for one of your clients, scoped and estimated upfront.",
    billing: "Fixed price per project or milestone",
    price: "customDevelopment",
  },
  {
    title: "Part-time development",
    body: "A set number of days a week on one client account, working inside your team's process.",
    billing: "Monthly",
    price: "developmentRetainer",
  },
  {
    title: "Reserved monthly capacity",
    body: "A block of senior development time each month that you can use across clients as your backlog needs.",
    billing: "Monthly retainer",
    price: "developmentRetainer",
  },
  {
    title: "Long-term partnership",
    body: "Your go-to developer for Laravel and Next.js work: maintenance accounts, new builds and the hard problems.",
    billing: "Agreed per partnership",
  },
];

/**
 * The founders' entry offer. Edit `scope` to match what you're willing
 * to include; keep it bounded so the assessment never becomes open-ended.
 */
export const ASSESSMENT = {
  name: "Technical assessment",
  price: "technicalAssessment" as PriceKey,
  receives: [
    "A review of your existing application: code, database, hosting and third-party services",
    "The major engineering risks, explained in plain language",
    "Prioritized recommendations: what to fix now, what can wait, what to leave alone",
    "An implementation roadmap you can follow with me or with another developer",
    "Estimated effort for the improvements you want to go ahead with",
  ],
  scope: [
    "Covers one application: one codebase and its production setup",
    "Delivered as a written report, walked through together on a call",
    "Fixed scope and fixed price, agreed before I start",
  ],
};
