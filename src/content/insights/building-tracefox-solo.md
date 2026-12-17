---
title: "What I learned building Tracefox on my own"
description: "Building and running a SaaS alone: narrowing the product to one job, choosing boring infrastructure, and why I moved background jobs from a hosted service to BullMQ and Redis."
category: "Founders"
draft: true
# publishedAt: 2027-02-01
relatedServices: ["for-founders", "fractional-technical-lead"]
relatedCaseStudies: ["tracefox"]
---

<!--
  DRAFT. The facts below come from the Tracefox repository and its docs
  (stack, the Inngest → BullMQ migration in May 2026, the plans). The
  opinions and stories need your voice: fill in every [YOUR INPUT] or cut it.
-->

[Tracefox](/projects/tracefox/) tests e-commerce checkouts in a real browser on a schedule and tells you which step failed. I built it alone: the product decisions, the app, the browser-automation engine, billing and infrastructure. These are the lessons I'd pass on to another founder, technical or not.

## 1. Narrow the product until it does one job well

Tracefox started with a wider scope, including tracking-script and cookie monitoring. The more I worked on it, the clearer it became that one problem was worth more than the others: a checkout that silently stops working.

[YOUR INPUT: what made you narrow it down. A conversation, a test with an agency, your own experience on the VisitFootball side?]

Narrowing it made everything easier: the homepage, the pricing, the onboarding, and the engineering. Every feature now has to answer one question: does it help someone find a broken checkout sooner?

## 2. Keep the core stack boring

The app is Next.js and TypeScript on PostgreSQL (through Prisma), with Stripe for subscriptions. None of that is exciting, and that's the point. When you're the only developer, every unfamiliar tool is a future 2 a.m. problem you'll be solving alone.

The interesting part, driving Chromium with Playwright through real checkouts, is where the novelty budget goes.

## 3. Separate the work that's slow and fragile

Browser runs are slow, memory-hungry and occasionally flaky. They don't belong in the web app's request cycle. Tracefox runs them in a separate worker process, so a stuck browser can't take the dashboard down with it, and the two can be scaled and deployed separately on Railway.

## 4. Know when a hosted service stops paying for itself

Background jobs originally ran on Inngest, a hosted workflow service. It got me moving quickly. In May 2026 I moved them to BullMQ and Redis, running in my own worker. Two reasons:

- **Vendor independence.** The scheduler and the queues are the heart of the product. I wanted them in code and infrastructure I control.
- **The shape of the work.** Each run needs a fresh browser, and the hosted model made that expensive for this kind of workload. In my own worker I can decide how browsers are started and reused.

[YOUR INPUT: how the migration went in practice: what was harder than expected, anything you'd do differently.]

The lesson isn't "never use hosted services". It's to use them while they speed you up, and to notice the moment they start shaping your product instead.

## 5. Build the monitoring you'd want a customer to have

A product that monitors other people's checkouts has to monitor itself. Tracefox has a daily reliability check that alerts me when the scan failure rate rises above a threshold, a dashboard for the queues, and confirmation re-runs before a failure is reported, so customers aren't woken up by a flaky network.

## 6. Pricing is a product decision

Tracefox has a free plan and three paid tiers, with a trial on paid plans. [YOUR INPUT: how you arrived at the plans and limits, and what you've learned since.]

## What this means for client work

Running my own product changed how I work for clients. I'm quicker to ask what a feature is worth, more careful with anything that touches money, and more willing to choose the boring option. If you're a founder weighing those trade-offs, [that's work I do](/for-founders/).
