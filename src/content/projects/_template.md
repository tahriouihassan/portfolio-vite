---
# ── Copy this file to add a project. Filename = URL slug (my-project → /projects/my-project)
title: "Project Name"
description: "One line about what it is and who it's for (also the case study's meta description)."
# Title tag for the case-study page; describe the problem, not just the name.
seoTitle: "Project Name Case Study: What Was Built and Why"
tech: ["Next.js", "Strapi", "PostgreSQL"]
# Optional screenshot. Drop the file in src/assets/featured/ and point to it.
# Genuine screenshots only. Delete this line if you don't have one.
image: "../../assets/featured/your-image.webp"
imageAlt: "What the screenshot shows, in one sentence"
# "screenshot" (page capture, shown framed) or "fill" (a composed visual on its own background)
imageStyle: "screenshot"
# Optional links. Remove `link` once the site goes offline.
link: "https://example.com"
repo: "https://github.com/you/repo"
# Show on the homepage featured grid?
featured: false
# "active" = shown in the projects grid · "archived" = earlier-projects list
status: "active"
# live · in-development · prototype · offline (shown as a label)
stage: "live"
# Lower numbers appear first
order: 100
# ── Optional case-study header fields (only used if this file has body text) ──
role: "Lead Full-Stack Developer"
year: "2025"
client: "Client / Company"
outcome: "The headline result in one line. Only facts you can back up."
# How you relate to it: "I lead development" · "My product, built solo" · "Built at a previous employer"
relationship: "Built at a previous employer"
# Who else worked on it. Be precise about your part.
team: "Built by a team of three; I owned the backend."
# Short context line shown in the header
scope: "Web app · team-built"
# 2–4 bullets: what you personally delivered (shown on the homepage and Work page)
highlights:
  - "What you built or decided"
  - "Another concrete contribution"
# Service page slugs this case study supports (shown as related links at the end)
relatedServices: ["laravel-developer"]
# Summary panel under the hero. Only restate facts from the body.
glance:
  problem: "The business problem in one or two sentences."
  role: "Your role in one or two sentences."
  outcome: "The verifiable outcome."
# French card text (falls back to English when missing)
fr:
  description: "Une phrase sur ce que c'est et pour qui."
  outcome: "Le résultat principal en une ligne."
---

<!--
  Everything below the frontmatter is OPTIONAL.
  - Leave it empty  → this project is just a card.
  - Write markdown  → it becomes a full case study at /projects/<slug>,
                       and a "Read case study" link appears on the card.
  - French version  → add src/content/projects-fr/<slug>.md with the same slug.

  Suggested structure:
-->

## Overview

What the product is, who it's for, and where you fit in.

## Business context

What the business needed and why it mattered.

## My role and the team

What you owned, what the team owned.

## Key challenges

What made it hard, commercially and technically.

## Architecture

A simplified, conceptual view (use the FlowDiagram component in .mdx files). No internal URLs or credentials.

## Decisions and trade-offs

The choices you made, and what each one cost.

## Outcomes

What shipped and what changed. No invented numbers.

## Lessons learned

What you'd keep, and what you'd do differently.
