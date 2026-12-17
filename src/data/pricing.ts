/**
 * ─────────────────────────────────────────────────────────────
 *  PRICING: one place for every starting price on the site.
 *
 *  Nothing is shown publicly until you set `public: true` on an
 *  entry. While hidden, pages explain how the engagement is
 *  priced instead (the `hiddenNote`). Amounts are in USD.
 * ─────────────────────────────────────────────────────────────
 */

export type PriceUnit = "one-off" | "month" | "quote";

export interface Price {
  label: string;
  /** Starting price in USD. null = quoted individually. */
  from: number | null;
  unit: PriceUnit;
  /** Show the starting price publicly. Keep false until the package is confirmed. */
  public: boolean;
  /** What visitors see instead of a number while the price is hidden. */
  hiddenNote: string;
}

export const PRICING = {
  technicalAssessment: {
    label: "Technical assessment",
    from: 299,
    unit: "one-off",
    public: false,
    hiddenNote: "Fixed price, agreed before I start",
  },
  checkoutAudit: {
    label: "Checkout audit",
    from: 299,
    unit: "one-off",
    public: false,
    hiddenNote: "Fixed price per store, agreed before I start",
  },
  laravelAssessment: {
    label: "Laravel application assessment",
    from: 499,
    unit: "one-off",
    public: false,
    hiddenNote: "Fixed price, agreed before I start",
  },
  nextjsPerformanceAudit: {
    label: "Next.js performance audit",
    from: 499,
    unit: "one-off",
    public: false,
    hiddenNote: "Fixed price, agreed before I start",
  },
  maintenance: {
    label: "Monthly maintenance",
    from: 499,
    unit: "month",
    public: false,
    hiddenNote: "Monthly, based on the capacity you reserve",
  },
  developmentRetainer: {
    label: "Development retainer",
    from: 1500,
    unit: "month",
    public: false,
    hiddenNote: "Monthly, based on the capacity you reserve",
  },
  technicalLeadership: {
    label: "Technical leadership",
    from: 2500,
    unit: "month",
    public: false,
    hiddenNote: "Monthly retainer, scoped on a call",
  },
  customDevelopment: {
    label: "Custom development",
    from: null,
    unit: "quote",
    public: false,
    hiddenNote: "Quoted individually after a scoping call",
  },
} satisfies Record<string, Price>;

export type PriceKey = keyof typeof PRICING;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** "From $499/month", or null while the price is hidden or quoted. */
export function publicPrice(key: PriceKey): string | null {
  const p: Price = PRICING[key];
  if (!p.public || p.from === null) return null;
  return `From ${usd.format(p.from)}${p.unit === "month" ? "/month" : ""}`;
}

/** The public price if enabled, otherwise the explanatory note. */
export function priceLine(key: PriceKey): string {
  return publicPrice(key) ?? PRICING[key].hiddenNote;
}
