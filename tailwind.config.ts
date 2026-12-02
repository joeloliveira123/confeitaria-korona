import type { Config } from "tailwindcss";

const withAlpha = (variableName: string) =>
  `rgb(var(${variableName}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: withAlpha("--color-ivory-50"),
          100: withAlpha("--color-ivory-100"),
          200: withAlpha("--color-ivory-200"),
          300: withAlpha("--color-ivory-300"),
        },
        espresso: {
          700: withAlpha("--color-espresso-700"),
          800: withAlpha("--color-espresso-800"),
          900: withAlpha("--color-espresso-900"),
          950: withAlpha("--color-espresso-950"),
        },
        burgundy: {
          500: withAlpha("--color-burgundy-500"),
          600: withAlpha("--color-burgundy-600"),
          700: withAlpha("--color-burgundy-700"),
          800: withAlpha("--color-burgundy-800"),
        },
        gold: {
          400: withAlpha("--color-gold-400"),
          500: withAlpha("--color-gold-500"),
          600: withAlpha("--color-gold-600"),
        },
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        patisserie: "0 14px 36px -18px rgba(42, 29, 24, 0.16)",
        card: "0 6px 24px -12px rgba(42, 29, 24, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
