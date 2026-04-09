import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: { 300: "#86efac", 400: "#4ade80", 500: "#16a34a", 600: "#15803d", 700: "#166534" },
        dark: "#0a0a0a", charcoal: "#141414", smoke: "#1e1e1e", chalk: "#f5f5f5",
      },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
      animation: { "fire-glow": "fireGlow 3s ease-in-out infinite" },
      keyframes: { fireGlow: { "0%, 100%": { boxShadow: "0 0 40px #16a34a4d" }, "50%": { boxShadow: "0 0 80px #16a34a99" } } },
    },
  },
  plugins: [],
};
export default config;