# Conversion tracking

A small, privacy-conscious analytics layer: one script (`src/scripts/analytics.ts`), no paid dependencies, consent-gated Google Analytics, optional cookieless tools, and UTM attribution that follows the visitor to the contact form.

## What's configured

`src/consts.ts` → `ANALYTICS`:

| Setting | Current value | Meaning |
|---|---|---|
| `ga4Id` | `G-XZ86LZ27VZ` | Google Analytics 4. `""` turns it off |
| `requireConsent` | `true` | GA4 loads only after "Allow analytics" in the banner. Keep it on for EU/UK visitors |
| `plausibleDomain` | `""` | Optional [Plausible](https://plausible.io) (paid, cookieless, no banner needed) |
| `umamiWebsiteId` | `""` | Optional [Umami](https://umami.is) (free tier, cookieless) |
| `attributionStorage` | `"session"` | Where UTM data is kept: this tab only, or `"local"` for 30 days |
| `debug` | `false` | Logs every event to the console. Always on in `npm run dev` |

No environment variables are needed: GA4 measurement IDs and the Web3Forms key are public by design.

### Consent

- Visitors see a small, non-blocking banner. GA4 never loads unless they accept. Their choice is saved in `localStorage` (`ht.consent.analytics`).
- "Cookie settings" in the footer reopens the banner; declining after accepting removes GA cookies.
- GA4 runs with Google signals and ad personalization off.
- Events that happen before a choice are queued (max 30) and sent only if the visitor accepts.
- Cookieless tools (Plausible/Umami), if you enable one, receive events without a banner because they don't set cookies or store personal data.

### What is never sent

Form contents, names, email addresses, phone numbers or message text never go to analytics. The event layer drops any value containing `@` and truncates every value to 100 characters. Form events only carry the engagement type (e.g. `agency`) and the outcome.

## Events

| Event | Fired when | Useful parameters |
|---|---|---|
| `book_call_click` | Any Calendly link is clicked | `label` (where: `hero`, `cta_band`, `contact_aside`…) |
| `contact_form_start` | First focus inside the contact form | `engagement`, `service` (the `?service=` preset) |
| `contact_form_submit` | Web3Forms confirmed the message was delivered | `engagement`, `service` |
| `contact_form_error` | Validation, duplicate, rate limit, server or network failure | `reason`, `fields` / `status` |
| `email_click` | Any `mailto:` link | `label` |
| `whatsapp_click` | Any WhatsApp link | `label` |
| `linkedin_click` | Any LinkedIn link | `label` |
| `github_click` | Any GitHub link | `label` |
| `resume_view` | `/resume/` loads | |
| `resume_download` | The PDF link is clicked | `label` |
| `case_study_view` | A case study loads | `label` (slug) |
| `service_view` | A service page loads | `label` (slug) |
| `agency_page_view` | `/agencies/` loads | |
| `founder_page_view` | `/for-founders/` loads | |
| `tracefox_click` | A link to tracefox.co | |
| `external_project_click` | A link to a live project site (VisitFootball, OpenMatch…) | `label` (hostname) |

| `inline_cta_click` | The short prompt under a list of problems (agencies, founders, service pages) or the case-study sidebar card | `label` (e.g. `agencies_problems`, `laravel-rescue_pains`, `case_aside_tracefox`) |
| `audience_route_click` | One of the "Start where it fits" links under the homepage hero | `label` (the page it leads to) |
| `email_copy` | The **Copy** button next to the email address on /contact/ | |

Also sent: `case_study_click`, `related_click`, `resume_click`, `upwork_click`. Every event includes `page_path`.

### How events are attached

- **Automatically**, from the link target: Calendly, `mailto:`, WhatsApp, LinkedIn, GitHub, Upwork, Tracefox, `.pdf`, `/resume/`, project sites.
- **Explicitly** with attributes: `data-track="event_name"` and optional `data-track-label="where"`. `Button.astro` exposes these as `track` / `trackLabel` props.
- **Page-level** events: pass `pageEvent` (and `pageLabel`) to `BaseLayout`.
- From code: `import { track } from "../scripts/analytics"` (or `window.track(name, params)`).

Listen to every event in the browser (for debugging or another tool) with `window.addEventListener("analytics:event", e => console.log(e.detail))`.

## Attribution (UTM)

1. When someone lands with `utm_source`, `utm_medium`, `utm_campaign` and/or `utm_content`, the values, landing page and referrer host are stored (last touch wins).
2. Without UTMs, the external referrer is stored once (e.g. `linkedin.com`).
3. The data stays available while they browse other pages (in this tab, or 30 days with `attributionStorage: "local"`).
4. GA4 receives the campaign on the first page view, so it appears under *Traffic acquisition → Session campaign*.
5. **When they send the contact form, the attribution is included in the email you receive** (`attribution: utm_source=linkedin; utm_medium=outreach; …`), along with the `?service=` preset and the page they came from. Even with analytics declined, you know which campaign a lead came from.

### Booked calls (Calendly)

Every Calendly link on the site is rewritten when the page loads, so the booking itself records where it came from. Calendly stores these with each booking (open the event in Calendly, or export bookings to CSV):

| Parameter | Value |
|---|---|
| `utm_source` | The campaign source if there is one (`linkedin`), else the referring site (`www.google.com`), else `tahrioui.me` for direct visits |
| `utm_medium` | The campaign medium (`outreach`), else `referral` or `website` |
| `utm_campaign` | The campaign name, only when the visitor came from a campaign link |
| `utm_content` | The campaign's `utm_content` if set, else the button that was clicked (`header`, `cta_band`, `agencies_problems`…) |
| `utm_term` | The page and the button, e.g. `/agencies/ agencies_problems` |

Nothing personal is added, and parameters already in `CONTACT.bookingUrl` are left alone. This works without cookies or consent, like the attribution line in form emails.

Building outreach links: see [OUTREACH-LANDING-PAGES.md](OUTREACH-LANDING-PAGES.md).

## Setting up GA4

1. **Key events:** in GA4 → Admin → Events, mark `contact_form_submit` and `book_call_click` as key events (conversions). Optionally `resume_download` and `email_click` too.
2. **Custom dimensions** (Admin → Custom definitions, event scope): `label`, `engagement`, `service`, `reason`. Without these, the parameters are collected but not reportable.
3. **Reports to build** (Explore → Free form):
   - Leads by campaign: rows *Session campaign*, *Session source/medium*; values *Key events*; filter event name = `contact_form_submit`.
   - Landing page performance: rows *Landing page*; values *Sessions*, *Key events*.
   - Form funnel: `contact_form_start` → `contact_form_submit`, broken down by `engagement`. Look at `contact_form_error` by `reason` if the drop-off is high.
   - Which CTA works: `book_call_click` by `label`.
4. **Calendly**: bookings happen on calendly.com, so GA never sees a completed booking. The site handles attribution for you instead: see *Booked calls* below.

## Evaluating conversions

Track these monthly:

| Question | Metric |
|---|---|
| Are outreach pages working? | Sessions on `/agencies/` and `/for-founders/` by `utm_campaign`, and their `contact_form_submit` + `book_call_click` |
| Which service pages bring leads? | `service_view` by `label`, then key events by landing page |
| Is the form a problem? | `contact_form_start` ÷ `contact_form_submit`, and `contact_form_error` by `reason` |
| Recruiters vs clients | Form submissions with `engagement = full-time`, and `resume_view` / `resume_download` |
| Is Tracefox getting traffic from here? | `tracefox_click` |
| Which campaign or button produced booked calls? | Calendly bookings by `utm_campaign` and `utm_content` (see *Booked calls*) |
| Do the in-page prompts earn their place? | `inline_cta_click` by `label`, compared with `book_call_click` from the closing band (`cta_band`) |
| Does the homepage router help? | `audience_route_click` by `label`, then key events on those pages |

Remember that GA only sees visitors who accepted cookies (often well under half in Europe). Treat GA numbers as a sample and your inbox (with the attribution line in each message) as the source of truth for lead counts.

## Testing locally

`npm run dev`, open the browser console: every event is logged as `[analytics] name {…}`. GA never loads in development unless you accept the banner. Don't submit the real form while testing: it sends a real email.
