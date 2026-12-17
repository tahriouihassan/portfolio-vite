/** @type {import('tailwindcss').Config} */

/**
 * Design tokens. Light-first palette, one accent, neutral greys.
 * Contrast (on #FFFFFF): ink 17.7:1 · ink-2 7.0:1 · ink-3 4.8:1 · accent 5.9:1.
 * ink-3 is the lightest colour allowed for body-size text.
 */
export default {
  content: ["src/**/*.astro", "src/**/*.{js,jsx,ts,tsx,md,mdx,html}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      black: "#000000",
      canvas: "#FFFFFF",
      surface: "#F7F8FA",
      sunken: "#EFF1F5",
      ink: {
        DEFAULT: "#111827",
        2: "#525866",
        3: "#667085",
      },
      line: {
        DEFAULT: "#E6E8EC",
        strong: "#D0D5DD",
      },
      accent: {
        DEFAULT: "#2457E6",
        hover: "#1C47C4",
        soft: "#EEF3FE",
        ink: "#1A3FA8",
      },
      success: {
        DEFAULT: "#067647",
        dot: "#17B26A",
        soft: "#ECFDF3",
      },
      warning: {
        DEFAULT: "#B54708",
        dot: "#F79009",
        soft: "#FFFAEB",
      },
      danger: {
        DEFAULT: "#B42318",
        soft: "#FEF3F2",
      },
      // Dark band used sparingly (agency section, closing CTA).
      night: {
        DEFAULT: "#0B1220",
        2: "#141C2E",
        line: "#25304A",
        text: "#C5CBD8",
        muted: "#98A2B8",
      },
    },
    fontFamily: {
      sans: ["'Geist Variable'", "ui-sans-serif", "system-ui", "-apple-system", "'Segoe UI'", "Roboto", "Arial", "sans-serif"],
      mono: ["'Geist Mono Variable'", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      maxWidth: {
        wrap: "1200px",
        prose: "42rem",
      },
      fontSize: {
        // Display sizes with tight tracking baked in.
        "display-xl": ["clamp(2.35rem, 1.6rem + 3.2vw, 3.9rem)", { lineHeight: "1.04", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2rem, 1.5rem + 2.2vw, 3.1rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.65rem, 1.3rem + 1.5vw, 2.35rem)", { lineHeight: "1.15", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.3rem, 1.15rem + 0.6vw, 1.6rem)", { lineHeight: "1.25", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        card: "14px",
        btn: "10px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(16, 24, 40, 0.05)",
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
        lift: "0 12px 32px -12px rgba(16, 24, 40, 0.18), 0 2px 6px rgba(16, 24, 40, 0.05)",
        shot: "0 24px 60px -24px rgba(16, 24, 40, 0.28), 0 4px 12px -4px rgba(16, 24, 40, 0.08)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
