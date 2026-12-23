/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        raised: "rgb(var(--raised) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          strong: "rgb(var(--accent-strong) / <alpha-value>)",
        },
        cyan: "rgb(var(--cyan) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"Inter"', "system-ui", "sans-serif"],
      },
      fontSize: {
        mega: ["clamp(3rem, 6.2vw, 6rem)", { lineHeight: "1.02", letterSpacing: "-0.04em" }],
        huge: ["clamp(2.5rem, 4.5vw, 4.5rem)", { lineHeight: "1.04", letterSpacing: "-0.035em" }],
        big: ["clamp(2rem, 3.5vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.035em" }],
      },
      maxWidth: { site: "1440px" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
