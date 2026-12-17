---
title: "Why a website can be online while its checkout is broken"
description: "Uptime monitors check that a page answers. Checkouts fail in the steps after that: scripts, third-party services, payment redirects and webhooks. Here's where, and how to catch it."
category: "E-commerce"
draft: true
# publishedAt: 2027-01-15
relatedServices: ["checkout-audit", "website-maintenance"]
relatedCaseStudies: ["tracefox", "visitfootball"]
---

<!--
  DRAFT. Before publishing:
  - Replace every [YOUR INPUT] with a real example or remove the sentence.
  - Set draft: false and a publishedAt date.
  - Keep client names and figures out unless you're allowed to share them.
-->

Most monitoring answers one question: does the homepage return a 200? That's useful, and it says almost nothing about whether someone can buy something.

A checkout is a chain of a dozen steps, several of them owned by other companies. The page can load perfectly while one link in that chain is broken, and the first sign is often a quiet week in the sales report.

## Where checkouts actually break

These are the places I look first, roughly in the order they cause trouble.

### JavaScript that fails after the page loads

The cart drawer, the shipping selector and the "Continue" button are usually JavaScript. A new script from a marketing tool, a theme update or a browser change can throw an error that stops the next step from appearing. The page is "up". The button just doesn't do anything.

### Third-party services in the middle of the flow

Address lookup, tax calculation, shipping rates, fraud checks, consent banners: each is an outside service that can be slow or down. When one times out, many checkouts don't show an error. They show a spinner forever.

### The payment redirect and the return trip

Hosted payment pages (Mollie, Stripe Checkout, PayPal and others) mean the customer leaves your site and comes back. Problems hide on both sides: a wrong return URL after a domain change, a payment method switched off in the provider's dashboard, or a currency or country that isn't enabled.

### Webhooks: the order that was paid but never created

The browser coming back isn't proof of payment. The provider's webhook is. If the webhook endpoint fails (a deployment changed the route, a signature check broke, a queue worker stopped) the customer pays and the order never moves on. These are the expensive ones, because they turn into support tickets and refunds.

[YOUR INPUT: a short, anonymized example of a webhook or payment issue you've diagnosed, what the symptom looked like and what the cause turned out to be.]

### Discount codes, shipping rules and edge cases

Promotions and shipping rules change more often than code. A discount that pushes an order total to zero, a shipping zone that excludes a country you sell to, or a product variant without stock data can each block a subset of customers while everyone else checks out fine.

### Mobile-only problems

A cookie banner covering the pay button on small screens, an input that triggers the wrong keyboard, a sticky element hiding the error message. Desktop testing won't find these.

## How to catch it before customers do

- **Test the whole journey, not the homepage.** Add to cart, apply a code, pick shipping, reach the payment step, ideally on desktop and mobile.
- **Run it on a schedule and after every deployment.** Most breakages come from a change: yours, a plugin's or a provider's.
- **Watch the server side too.** Log webhook failures and alert on them. A healthy order rate is a better signal than any uptime check.
- **Use test modes and test cards.** All checkout testing should be authorized and use the payment provider's test environment, so no real charges are made.

This is the problem I built [Tracefox](/projects/tracefox/) to solve for myself and for agencies: it replays checkout flows in a real browser on a schedule and reports the step that failed. You don't need a tool to start, though. A written checklist run by a person every week catches a surprising amount.

## If you'd like a second pair of eyes

A [checkout audit](/checkout-audit/) is a scoped, authorized review of your checkout across devices, payment methods and edge cases, with a prioritized list of what to fix.
