import type { ServicePage } from "./types";

export const checkoutAudit: ServicePage = {
  slug: "checkout-audit",
  order: 5,
  icon: "cart",
  name: "Checkout audit",
  summary:
    "A structured, authorized test of your store's path to purchase (cart, discounts, shipping, payment, emails) on desktop and mobile, with a prioritized list of what's broken or costing you sales.",
  group: "fix",
  contactService: "checkout-audit",
  price: "checkoutAudit",
  entryOffer: "Checkout audit",
  seo: {
    title: "E-commerce Checkout Audit for Stores and Agencies",
    description:
      "An authorized, scoped checkout audit: cart, discounts, shipping, payments, mobile and error handling, with practical fixes. By the developer behind Tracefox.",
  },
  hero: {
    eyebrow: "E-commerce checkout audit",
    h1: "Find out what's breaking your checkout before your customers do.",
    lead: "A store can be online and still lose sales: a discount code that stops applying, shipping that fails for one country, a payment button that never loads on mobile. I test your checkout the way customers use it, on desktop and mobile, and give you a prioritized list of what to fix.",
    cta: "Request a checkout audit",
  },
  pains: {
    heading: "Signs it's worth an audit",
    items: [
      "Conversion dropped and nobody can say which step is responsible.",
      "A theme, plugin or app update went out, and you're not sure what it changed.",
      "Customers occasionally email to say they couldn't pay, but you can't reproduce it.",
      "You sell to several countries, currencies or shipping zones and only ever test one.",
      "You're an agency responsible for client stores and want a repeatable check before and after releases.",
    ],
  },
  included: {
    heading: "What I check",
    items: [
      { title: "Cart behavior", body: "Adding, updating and removing items, variants, stock limits and persistence between visits." },
      { title: "Discount codes", body: "Valid, expired and stacked codes, minimum spends and how errors are communicated." },
      { title: "Shipping options", body: "Rates and options for the countries and zones you sell to, including edge cases like islands or PO boxes where relevant." },
      { title: "Payment integrations", body: "Each payment method loads and hands over correctly. Paying is only completed with methods and test modes you approve." },
      { title: "Mobile usability", body: "Tap targets, keyboards, autofill, sticky elements and layout on real phone viewport sizes." },
      { title: "Errors and confirmation", body: "What customers see when something fails, plus order confirmation pages and emails." },
    ],
  },
  excluded: {
    heading: "Scope and rules",
    items: [
      "I only test stores you own or are authorized to test, within a scope we agree in writing.",
      "No real charges unless you set them up: tests stop before payment, use test modes, or use a 100%-off code you create.",
      "No load or penetration testing. This is a functional and usability audit.",
      "Fixes aren't included in the audit price. I can quote for them, or your developers can use the report.",
    ],
  },
  deliverables: {
    heading: "What you receive",
    items: [
      "A written report with each issue, where it happens and how to reproduce it",
      "Screenshots of every failure as a customer would see it",
      "Issues ranked by likely revenue impact and effort to fix",
      "Practical recommendations your developers can act on",
      "Optional: automated checks set up in Tracefox so the same flows are retested on a schedule",
    ],
  },
  experience: {
    heading: "Why me",
    body: "I lead development on ticketing and travel platforms where every order is high-value and time-bound, and I built Tracefox, a SaaS that replays checkouts in a real browser and reports the step that failed.",
    points: [
      "Checkout and payment flows in production, including iDEAL, PayPal and card payments.",
      "Webhooks, order workflows, order documents and transactional email.",
      "Tracefox: scheduled real-browser checkout tests on desktop, mobile and tablet viewports, built solo.",
      "Experience with what makes browser tests flaky, so reported issues are real issues.",
    ],
  },
  scenarios: {
    heading: "Who it's for",
    items: [
      {
        title: "Shopify and WooCommerce stores",
        body: "A one-off audit before peak season, or after a theme or plugin change, with the flows that matter set up for ongoing checks.",
      },
      {
        title: "Custom e-commerce platforms",
        body: "Laravel, Next.js or headless setups where the checkout is your own code, and the audit can go deeper into payment handling and webhooks.",
      },
      {
        title: "Digital agencies",
        body: "Run the audit under your agency's name for a client, or before handing over a new build.",
      },
    ],
  },
  process: {
    heading: "How the audit runs",
    steps: [
      { title: "Scope", body: "Which store, which countries and payment methods, and what may and may not be completed." },
      { title: "Authorization", body: "Written confirmation that you own or are authorized to test the store." },
      { title: "Testing", body: "Manual and automated passes on desktop and mobile, with everything recorded." },
      { title: "Report and call", body: "The written report, then a call to walk through it and agree next steps." },
    ],
  },
  faq: [
    {
      q: "Will you place real orders?",
      a: "Only if you want and set it up. By default, tests stop before payment or use test modes. A full order can be completed with a 100%-off code you create, so nobody is charged.",
    },
    {
      q: "Is this the same as Tracefox?",
      a: "No. Tracefox is my product for automated, scheduled checkout tests. The audit is a hands-on review by me. Tracefox helps me record and repeat flows, and you can keep using it afterwards if you want ongoing monitoring, but you don't have to.",
    },
    {
      q: "Which platforms do you cover?",
      a: "Shopify, WooCommerce and custom-built stores. If you're on something else, ask.",
    },
    {
      q: "Can you fix what you find?",
      a: "Often, yes, especially on custom Laravel or Next.js stores. Fixes are quoted separately so the audit stays independent.",
    },
  ],
  caseStudies: ["tracefox", "visitfootball"],
  related: ["website-maintenance", "agencies", "laravel-developer"],
  reviews: ["2-upwork-sibaji"],
  closing: {
    heading: "Want a second pair of eyes on your checkout?",
    body: "Send me the store URL, the countries you sell to and the payment methods you offer. I'll confirm the scope and what I need from you.",
  },
  fr: {
    name: "Audit de checkout",
    summary:
      "Un test structuré et autorisé du parcours d'achat de votre boutique (panier, codes promo, livraison, paiement, e-mails) sur ordinateur et mobile, avec une liste priorisée de ce qui bloque les ventes.",
  },
};
