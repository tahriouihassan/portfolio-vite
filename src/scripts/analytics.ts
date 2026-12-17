/**
 * Privacy-conscious analytics layer. See CONVERSION-TRACKING.md.
 *
 * - Providers are configured in src/consts.ts (ANALYTICS). With none
 *   configured, nothing is loaded and track() only logs in development.
 * - GA4 sets cookies, so with `requireConsent` it loads only after the
 *   visitor accepts. Plausible / Umami are cookieless and load directly.
 * - Campaign attribution (utm_*) is kept in session (or local) storage so
 *   it survives internal navigation and is attached to contact-form emails.
 * - Events never contain form contents, names or email addresses.
 */

interface Config {
  ga4Id: string;
  requireConsent: boolean;
  plausibleDomain: string;
  umamiWebsiteId: string;
  umamiSrc: string;
  attributionStorage: "session" | "local";
  debug: boolean;
}

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: ((event: string, opts?: { props?: Params }) => void) & { q?: unknown[] };
    umami?: { track: (event: string, data?: Params) => void };
    track?: (name: string, params?: Params) => void;
  }
}

const CONSENT_KEY = "ht.consent.analytics";
const ATTR_KEY = "ht.attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const LOCAL_TTL = 30 * 24 * 60 * 60 * 1000;

const cfg: Config = (() => {
  try {
    return JSON.parse(document.getElementById("analytics-config")?.textContent ?? "{}");
  } catch {
    return {} as Config;
  }
})();
const debug = cfg.debug || import.meta.env.DEV;

/* ── Attribution ─────────────────────────────────────────────── */

function store(): Storage | null {
  try {
    return cfg.attributionStorage === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

const externalHost = (url: string) => {
  try {
    const h = new URL(url).hostname;
    return h && h !== location.hostname ? h : "";
  } catch {
    return "";
  }
};

function captureAttribution() {
  const s = store();
  if (!s) return;
  const params = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) utm[k] = v.slice(0, 100);
  }
  if (Object.keys(utm).length) {
    // A new campaign click replaces older attribution (last touch).
    s.setItem(
      ATTR_KEY,
      JSON.stringify({ ...utm, landing_page: location.pathname, referrer: externalHost(document.referrer), captured_at: Date.now() })
    );
  } else if (!getAttribution()) {
    const ref = externalHost(document.referrer);
    if (ref) s.setItem(ATTR_KEY, JSON.stringify({ referrer: ref, landing_page: location.pathname, captured_at: Date.now() }));
  }
}

/** The stored campaign/referrer data for this visitor, or null. */
export function getAttribution(): Record<string, string> | null {
  const s = store();
  if (!s) return null;
  try {
    const a = JSON.parse(s.getItem(ATTR_KEY) ?? "null");
    if (!a) return null;
    if (cfg.attributionStorage === "local" && Date.now() - Number(a.captured_at) > LOCAL_TTL) {
      s.removeItem(ATTR_KEY);
      return null;
    }
    return a;
  } catch {
    return null;
  }
}

/* ── Consent ─────────────────────────────────────────────────── */

type Consent = "granted" | "denied" | null;

const needsConsent = () => Boolean(cfg.ga4Id && cfg.requireConsent);

function getConsent(): Consent {
  try {
    return window.localStorage.getItem(CONSENT_KEY) as Consent;
  } catch {
    return null;
  }
}

function setConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
}

/* ── Providers ───────────────────────────────────────────────── */

let gaLoaded = false;
let umamiReady = false;
const pending: [string, Params][] = [];
const umamiPending: [string, Params][] = [];

function loadScript(src: string, attrs: Record<string, string> = {}, onload?: () => void) {
  const el = document.createElement("script");
  el.src = src;
  el.defer = true;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (onload) el.addEventListener("load", onload);
  document.head.appendChild(el);
}

function loadGA() {
  if (gaLoaded || !cfg.ga4Id) return;
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  const gtag = window.gtag;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());

  // If the visitor arrived from a campaign link on an earlier page (before
  // accepting), pass that campaign on so GA attributes the session correctly.
  let pageLocation = location.href;
  const a = getAttribution();
  if (a?.utm_source && !new URLSearchParams(location.search).has("utm_source")) {
    const u = new URL(location.href);
    for (const k of UTM_KEYS) if (a[k]) u.searchParams.set(k, a[k]);
    pageLocation = u.href;
  }
  gtag("config", cfg.ga4Id, {
    page_location: pageLocation,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.ga4Id)}`);
}

function revokeGA() {
  if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
  // Remove GA cookies set on this domain.
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      const domain = location.hostname.replace(/^www\./, "");
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  }
}

function loadCookieless() {
  if (cfg.plausibleDomain) {
    window.plausible =
      window.plausible ||
      Object.assign(
        (...args: unknown[]) => {
          (window.plausible!.q = window.plausible!.q || []).push(args);
        },
        { q: [] as unknown[] }
      );
    loadScript("https://plausible.io/js/script.js", { "data-domain": cfg.plausibleDomain });
  }
  if (cfg.umamiWebsiteId) {
    loadScript(cfg.umamiSrc, { "data-website-id": cfg.umamiWebsiteId }, () => {
      umamiReady = true;
      for (const [n, p] of umamiPending.splice(0)) window.umami?.track(n, p);
    });
  }
}

const anyProvider = () => Boolean(cfg.ga4Id || cfg.plausibleDomain || cfg.umamiWebsiteId);

/* ── Events ──────────────────────────────────────────────────── */

/** Strip anything that could carry personal data. */
function sanitize(params: Params): Params {
  const out: Params = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === "") continue;
    if (typeof v === "string") {
      if (v.includes("@")) continue;
      out[k] = v.slice(0, 100);
    } else out[k] = v;
  }
  return out;
}

function send(name: string, p: Params) {
  if (gaLoaded && window.gtag) window.gtag("event", name, p);
  if (cfg.plausibleDomain && window.plausible) window.plausible(name, { props: p });
  if (cfg.umamiWebsiteId) {
    if (umamiReady && window.umami) window.umami.track(name, p);
    else umamiPending.push([name, p]);
  }
}

export function track(name: string, params: Params = {}) {
  const payload = sanitize({ ...params, page_path: location.pathname });
  if (debug) console.info("[analytics]", name, payload);
  window.dispatchEvent(new CustomEvent("analytics:event", { detail: { name, params: payload } }));
  if (!anyProvider()) return;

  // Cookieless providers get every event; GA waits for a consent decision.
  if (cfg.plausibleDomain || cfg.umamiWebsiteId) send(name, payload);
  if (cfg.ga4Id) {
    if (gaLoaded) window.gtag?.("event", name, payload);
    else if (needsConsent() && getConsent() === null && pending.length < 30) pending.push([name, payload]);
  }
}

function flushPendingToGA() {
  for (const [n, p] of pending.splice(0)) window.gtag?.("event", n, p);
}

/* ── Automatic click tracking ────────────────────────────────── */

const PROJECT_HOSTS = /(visitfootball\.com|voetbaltrips\.com|voetbaltickets\.nl|trustedseats\.com|lmoniteur\.ma|aistackhunter\.com)$/;

function inferEvent(a: HTMLAnchorElement): string | null {
  const href = a.getAttribute("href") ?? "";
  if (href.startsWith("mailto:")) return "email_click";
  if (/\.pdf($|\?)/i.test(href)) return "resume_download";
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, "");
  if (host.endsWith("calendly.com")) return "book_call_click";
  if (host === "wa.me" || host.endsWith("whatsapp.com")) return "whatsapp_click";
  if (host.endsWith("linkedin.com")) return "linkedin_click";
  if (host.endsWith("github.com")) return "github_click";
  if (host.endsWith("upwork.com")) return "upwork_click";
  if (host.endsWith("tracefox.co")) return "tracefox_click";
  if (PROJECT_HOSTS.test(host) || a.dataset.project) return "external_project_click";
  if (url.pathname.startsWith("/resume")) return "resume_click";
  return null;
}

function onClick(e: MouseEvent) {
  const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a[href], [data-track]");
  if (!el) return;
  const explicit = el.dataset.track;
  const name = explicit || (el instanceof HTMLAnchorElement ? inferEvent(el) : null);
  if (!name) return;
  let label = el.dataset.trackLabel;
  if (!label && el instanceof HTMLAnchorElement && name === "external_project_click") {
    label = new URL(el.href).hostname.replace(/^www\./, "");
  }
  track(name, { label, link_text: el.textContent?.trim().replace(/\s+/g, " ").slice(0, 60) });
}

/* ── Booking-link attribution ────────────────────────────────── */

// Calendly stores utm_* parameters with each booking, so a booked call can be
// traced to the campaign and the button that produced it. Only campaign names,
// the referring site and the page path are added: nothing personal.
function tagBookingLinks() {
  const a = getAttribution();
  const clean = (v?: string) => (v && !v.includes("@") ? v.slice(0, 100) : undefined);
  document.querySelectorAll<HTMLAnchorElement>('a[href*="calendly.com"]').forEach((link) => {
    let u: URL;
    try {
      u = new URL(link.href);
    } catch {
      return;
    }
    const label = link.dataset.trackLabel;
    const values: Record<string, string | undefined> = {
      utm_source: clean(a?.utm_source) ?? clean(a?.referrer) ?? location.hostname.replace(/^www\./, ""),
      utm_medium: clean(a?.utm_medium) ?? (a?.referrer ? "referral" : "website"),
      utm_campaign: clean(a?.utm_campaign),
      utm_content: clean(a?.utm_content) ?? clean(label),
      utm_term: clean(label ? `${location.pathname} ${label}` : location.pathname),
    };
    for (const [k, v] of Object.entries(values)) if (v && !u.searchParams.has(k)) u.searchParams.set(k, v);
    link.href = u.href;
  });
}

/* ── Consent banner ──────────────────────────────────────────── */

function initConsentUI() {
  const banner = document.getElementById("consent-banner");
  const reopen = document.querySelectorAll<HTMLButtonElement>("[data-consent-open]");
  if (!needsConsent()) return;
  reopen.forEach((b) => (b.hidden = false));
  if (!banner) return;

  const show = () => (banner.hidden = false);
  const hide = () => (banner.hidden = true);

  banner.querySelector("[data-consent-accept]")?.addEventListener("click", () => {
    setConsent("granted");
    hide();
    loadGA();
    flushPendingToGA();
  });
  banner.querySelector("[data-consent-decline]")?.addEventListener("click", () => {
    setConsent("denied");
    hide();
    pending.length = 0;
    if (gaLoaded) revokeGA();
  });
  reopen.forEach((b) => b.addEventListener("click", show));
  if (getConsent() === null) show();
}

/* ── Boot ────────────────────────────────────────────────────── */

captureAttribution();
tagBookingLinks();
window.track = track;
loadCookieless();
if (cfg.ga4Id && (!cfg.requireConsent || getConsent() === "granted")) loadGA();
initConsentUI();
document.addEventListener("click", onClick, { capture: true });

// Page-level conversion events (agency_page_view, case_study_view, …).
const pageEvent = document.body.dataset.pageEvent;
if (pageEvent) track(pageEvent, { label: document.body.dataset.pageLabel });
