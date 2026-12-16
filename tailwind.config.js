/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      paper: "var(--color-paper)",
      "paper-2": "var(--color-paper-2)",
      "paper-3": "var(--color-paper-3)",
      ink: "var(--color-ink)",
      "ink-2": "var(--color-ink-2)",
      muted: "var(--color-muted)",
      rule: "var(--color-rule)",
      "rule-2": "var(--color-rule-2)",
      accent: "var(--color-accent)",
      "accent-ink": "var(--color-accent-ink)",
      "accent-soft": "var(--color-accent-soft)",
      focus: "var(--color-focus)",
      cool: "var(--color-cool)",
      "cool-soft": "var(--color-cool-soft)",
    },
    fontFamily: {
      sans: "var(--font-body)",
      display: "var(--font-display)",
      mono: "var(--font-mono)",
    },
    extend: {
      borderRadius: {
        card: "var(--radius-card)",
        control: "var(--radius-control)",
        chip: "var(--radius-chip)",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};
