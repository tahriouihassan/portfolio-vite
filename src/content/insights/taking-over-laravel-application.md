---
title: "How to take over an existing Laravel application"
description: "The first two weeks with an inherited Laravel codebase: getting access, running it locally, finding the risky parts and making the first safe change, before anyone talks about a rewrite."
category: "Engineering"
draft: true
# publishedAt: 2027-01-29
relatedServices: ["laravel-rescue", "website-maintenance", "laravel-developer"]
relatedCaseStudies: ["visitfootball"]
---

<!--
  DRAFT. This describes a general process. Before publishing, check that
  every step matches how you actually work, and add one or two anonymized
  examples where it says [YOUR INPUT].
-->

Taking over someone else's application is a common situation: the original developer moved on, an agency handed it over, or the business grew and the code didn't. The temptation is to judge the code on day one. The better first step is to make sure you can run it, deploy it and undo a mistake.

This is the order I work in.

## 1. Get access to everything, in the owner's name

Before reading a line of code, I make a list: repository, hosting, database, DNS, domain registrar, email sending, payment providers, error tracking, backups and any third-party APIs. Each one should belong to the business, not to the previous developer.

If something is missing, that's the first risk to fix. A business that can't log in to its own server has a bigger problem than code quality.

## 2. Run it locally and write down how

Clone it, install dependencies, copy the environment file, run the migrations, seed or import data. Every step that doesn't work as expected goes into a `README` or a setup document. This is often the first piece of documentation the project has.

Things worth checking early:

- PHP and Laravel versions, and how far behind they are
- `composer.json` packages that are abandoned or pinned to old versions
- Queue workers, scheduled commands (`app/Console/Kernel.php` or `routes/console.php`) and what they do
- Anything configured only on the server and not in the code

## 3. Understand how it gets to production

How is it deployed today? A script, a CI pipeline, someone running `git pull` over SSH? I want one repeatable way to deploy and one way to roll back, ideally with a staging environment in between. Until that exists, every change is riskier than it needs to be.

## 4. Find the parts that touch money and data

Payments, invoices, order status changes, user permissions, imports and exports. These get read first and changed last. I look for missing database transactions, webhook handlers without idempotency checks, and jobs that can run twice.

[YOUR INPUT: an anonymized example of a risky pattern you found in an inherited codebase and how you dealt with it.]

## 5. Turn on visibility

If there's no error tracking, add it. Check the logs. Make sure failed jobs are recorded and someone is told about them. A week of real errors tells you more about an application than a week of reading code.

## 6. Make one small, safe change

Fix a small bug, release it through the new process, and confirm it in production. That proves the whole loop works: local setup, review, deploy, verify. Only then do bigger changes make sense.

## 7. Then decide: fix, refactor or rewrite

With access, a working deployment and a few weeks of error data, the rewrite question usually answers itself. Most applications need targeted refactoring of a few painful areas, not a rewrite. When a rewrite is justified, it's for specific reasons you can write down: an unsupported framework version with no upgrade path, a data model that blocks the business, or a codebase nobody can safely change.

## Need help with an inherited Laravel app?

That's exactly what a [Laravel rescue](/laravel-rescue/) engagement is for: an assessment of where the application stands, what's risky, and a prioritized plan, before any big decisions.
