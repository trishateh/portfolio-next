import type { Config } from "tailwindcss";

// Colours come from the CSS variables in globals.css so every utility follows
// the light, dark and system themes without `dark:` variants.
const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        hero: "var(--hero)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        pill: "var(--pill)",
        "pill-on": "var(--pill-on)",
        danger: "var(--danger)",
        accent: "var(--accent)",
        "on-accent": "var(--on-accent)",
      },
    },
  },
  plugins: [],
};

export default config;
