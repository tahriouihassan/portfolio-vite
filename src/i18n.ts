/**
 * Lightweight i18n for the two-locale site.
 * English lives at "/", French mirrors part of it under "/fr/".
 * Shared UI copy lives in src/copy/{en,fr}.ts; `fr` is typed against `en`,
 * so a missing French string is a type error instead of English leaking.
 */

import { en } from "./copy/en";
import { fr } from "./copy/fr";

export type Locale = "en" | "fr";

export const ui = { en, fr };

export function getLocale(url: URL): Locale {
  return url.pathname === "/fr" || url.pathname.startsWith("/fr/") ? "fr" : "en";
}

/** Normalize an internal path to the trailing-slash form the site serves. */
export function withSlash(path: string): string {
  const [p, hash] = path.split("#");
  const [pathname, query] = p.split("?");
  const out = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${out}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

/** EN paths that exist in both languages (used for hreflang + the switcher). */
export const TRANSLATED = ["/", "/services", "/about", "/contact", "/privacy", "/projects"];

/** Prefix a canonical EN path for the given locale ("/services" -> "/fr/services/"). */
export function localizePath(path: string, locale: Locale): string {
  const p = withSlash(path);
  if (locale === "en") return p;
  const base = p.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  // Only translated pages get a /fr prefix; everything else stays English.
  const isTranslated = TRANSLATED.includes(base) || base.startsWith("/projects/");
  if (!isTranslated) return p;
  return p === "/" ? "/fr/" : `/fr${p}`;
}

/** Given any pathname, return its EN base path ("/fr/services/" -> "/services"). */
export function basePath(pathname: string): string {
  let p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/fr") return "/";
  if (p.startsWith("/fr/")) p = p.slice(3);
  return p || "/";
}

/** Both-locale URLs for a pathname, or null if the page has no translation. */
export function alternates(pathname: string): { en: string; fr: string } | null {
  const base = basePath(pathname);
  if (!TRANSLATED.includes(base)) return null;
  return { en: withSlash(base), fr: base === "/" ? "/fr/" : `/fr${withSlash(base)}` };
}

type Glance = { problem: string; role: string; outcome: string };

/** Resolve the card-level fields of a project for a locale. */
export function resolveProject(
  data: {
    description: string;
    outcome?: string;
    role?: string;
    year?: string;
    scope?: string;
    team?: string;
    relationship?: string;
    imageAlt?: string;
    highlights: string[];
    glance?: Glance;
    fr?: {
      description: string;
      outcome?: string;
      role?: string;
      year?: string;
      scope?: string;
      team?: string;
      relationship?: string;
      imageAlt?: string;
      highlights?: string[];
      glance?: Glance;
    };
  },
  locale: Locale
) {
  const fr = locale === "fr" ? data.fr : undefined;
  return {
    description: fr?.description ?? data.description,
    outcome: fr?.outcome ?? data.outcome,
    role: fr?.role ?? data.role,
    year: fr?.year ?? data.year,
    scope: fr?.scope ?? data.scope,
    team: fr?.team ?? data.team,
    relationship: fr?.relationship ?? data.relationship,
    imageAlt: fr?.imageAlt ?? data.imageAlt,
    highlights: fr?.highlights ?? data.highlights,
    glance: fr?.glance ?? data.glance,
  };
}
