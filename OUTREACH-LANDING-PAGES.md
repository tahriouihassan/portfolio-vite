# Outreach landing pages

Which page to send to whom, and how to tag links so you can see what works. Every page below is English, loads fast on mobile, and ends in a contact form preset for that audience.

## Which page for which prospect

| Prospect | Send them to | Why |
|---|---|---|
| Agency owner, technical director, delivery manager | `/agencies/` | Written for agencies: capacity problems, how I join their workflow, white-label, engagement options, agency FAQ |
| Agency with a struggling Laravel client app | `/laravel-rescue/` | Specific problem, scoped first step |
| E-commerce agency or store | `/checkout-audit/` | Concrete, low-commitment offer; Tracefox as proof |
| SaaS founder (technical or not) | `/for-founders/` | Starts with a technical assessment; Tracefox as proof I've built a SaaS |
| Founder whose developer left | `/laravel-rescue/` or `/for-founders/` | Rescue if it's Laravel, founders page otherwise |
| Company needing ongoing support | `/website-maintenance/` | Monthly capacity, defined response times |
| Startup without a CTO | `/fractional-technical-lead/` | Part-time leadership |
| Next.js product with speed or SEO problems | `/nextjs-performance/` | Audit with a measurable before/after |
| Engineering manager or recruiter | `/resume/` (or `/projects/visitfootball/` for depth) | Scannable resume + PDF, then the leadership case study |
| Anyone else | `/` | The overview |

Proof pages worth linking in a follow-up: `/projects/visitfootball/` (leading a multi-brand platform with a Dutch team), `/projects/tracefox/` (built a SaaS alone).

## Tagging links (UTM)

Add these parameters to every link you send. They're stored when the visitor lands, survive navigation, show up in GA4 (if they accept analytics) and **are included in the email you receive when they use the contact form**.

| Parameter | Use for | Values to standardize on |
|---|---|---|
| `utm_source` | Where the link was posted | `linkedin`, `email`, `upwork`, `referral` |
| `utm_medium` | The kind of message | `outreach` (cold), `followup`, `dm`, `signature`, `post` |
| `utm_campaign` | What you're pitching | `agency_partnerships`, `laravel_support`, `checkout_audit`, `founders_assessment`, `maintenance`, `fractional_lead`, `engineering_roles` |
| `utm_content` | Which variant or batch | e.g. `nl_v1`, `uk_v2`, `jan_batch` |

Rules:

- Lowercase, underscores, no spaces.
- **Never put a person's name or email address in a UTM.** Company names are fine in `utm_content` if you want per-company tracking, but keep in mind the link is visible to the recipient.
- Keep a short list of campaign names and reuse them; GA reports group by exact value.

## Ready-to-use links

Agencies (LinkedIn and email):

```
https://www.tahrioui.me/agencies/?utm_source=linkedin&utm_medium=outreach&utm_campaign=agency_partnerships
https://www.tahrioui.me/agencies/?utm_source=email&utm_medium=outreach&utm_campaign=agency_partnerships&utm_content=nl_v1
https://www.tahrioui.me/agencies/?utm_source=email&utm_medium=outreach&utm_campaign=agency_partnerships&utm_content=uk_v1
```

Laravel support and rescue:

```
https://www.tahrioui.me/laravel-rescue/?utm_source=email&utm_medium=outreach&utm_campaign=laravel_support
https://www.tahrioui.me/laravel-developer/?utm_source=linkedin&utm_medium=outreach&utm_campaign=laravel_support
https://www.tahrioui.me/services/?utm_source=email&utm_medium=outreach&utm_campaign=laravel_support
```

E-commerce:

```
https://www.tahrioui.me/checkout-audit/?utm_source=email&utm_medium=outreach&utm_campaign=checkout_audit
https://www.tahrioui.me/checkout-audit/?utm_source=linkedin&utm_medium=outreach&utm_campaign=checkout_audit
```

SaaS founders:

```
https://www.tahrioui.me/for-founders/?utm_source=linkedin&utm_medium=outreach&utm_campaign=founders_assessment
https://www.tahrioui.me/for-founders/?utm_source=email&utm_medium=outreach&utm_campaign=founders_assessment#assessment
```

The second link jumps straight to the assessment offer. Query parameters always go **before** the `#fragment`.

Maintenance, leadership, performance:

```
https://www.tahrioui.me/website-maintenance/?utm_source=email&utm_medium=outreach&utm_campaign=maintenance
https://www.tahrioui.me/fractional-technical-lead/?utm_source=linkedin&utm_medium=outreach&utm_campaign=fractional_lead
https://www.tahrioui.me/nextjs-performance/?utm_source=email&utm_medium=outreach&utm_campaign=nextjs_performance
```

Roles and recruiters:

```
https://www.tahrioui.me/resume/?utm_source=linkedin&utm_medium=dm&utm_campaign=engineering_roles
```

Email signature and LinkedIn profile:

```
https://www.tahrioui.me/?utm_source=email&utm_medium=signature&utm_campaign=signature
https://www.tahrioui.me/?utm_source=linkedin&utm_medium=profile&utm_campaign=profile
```

## Linking straight to the contact form

`/contact/?service=<value>` preselects "What can I help with?". Combine with UTMs:

```
https://www.tahrioui.me/contact/?service=agency&utm_source=email&utm_medium=followup&utm_campaign=agency_partnerships
```

| `?service=` | Preselects |
|---|---|
| `agency` | Agency partnership |
| `laravel-rescue`, `maintenance`, `existing-app` | Existing application support |
| `laravel` | Laravel development |
| `nextjs`, `nextjs-performance` | Next.js development |
| `saas`, `technical-assessment`, `founders` | SaaS development |
| `checkout-audit` | Checkout audit |
| `technical-leadership`, `fractional` | Technical leadership |
| `full-time`, `role` | Full-time opportunity (hides the budget question) |

The raw value is also included in the email, so you know which page they came from. Aliases are defined in `src/data/contact.ts`.

Usually it's better to send the landing page, not the form: the page does the persuading, and every page ends in the preset form anyway. Use the direct form link for warm follow-ups ("here's where to send the details").

## Before a campaign

1. Open the link on your phone and check it reads well (most outreach is opened on mobile).
2. Check `AVAILABILITY.status` in `src/consts.ts` matches reality.
3. Check `public/og/agencies.png` (or the relevant page's image) looks right: it's the preview LinkedIn and Slack show. LinkedIn caches previews; use the [Post Inspector](https://www.linkedin.com/post-inspector/) to refresh it after changes.
4. After a week, compare campaigns in GA4 (*Session campaign* with key events) and count replies by the `attribution:` line in form emails.
