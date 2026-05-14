import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./contexts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#faf8f4", deep: "#f0ebe3" },
        ink: "#1a2d42",
        brand: {
          DEFAULT: "#1e5a8c",
          light: "#2d7ab8",
          dark: "#164a73",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", '"Times New Roman"', "Times", "serif"],
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Arial",
          '"Helvetica Neue"',
          "Helvetica",
          "sans-serif",
        ],
        display: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Arial",
          '"Helvetica Neue"',
          "Helvetica",
          "sans-serif",
        ],
      },
      boxShadow: {
        "member-glow": "0 28px 56px -16px rgba(30, 90, 140, 0.18)",
        "member-card": "0 2px 0 0 rgba(30, 90, 140, 0.06), 0 12px 32px -8px rgba(26, 45, 66, 0.08)",
      },
      keyframes: {
        "member-orb": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)", opacity: "0.35" },
          "33%": { transform: "translate(4%, -3%) scale(1.05)", opacity: "0.5" },
          "66%": { transform: "translate(-3%, 4%) scale(0.96)", opacity: "0.4" },
        },
        "member-line": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "home-hero-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "home-hero-float-alt": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-7px) translateX(3px)" },
        },
      },
      animation: {
        "member-orb": "member-orb 14s ease-in-out infinite",
        "member-orb-slow": "member-orb 22s ease-in-out infinite reverse",
        "member-line": "member-line 2.8s ease-in-out infinite",
        "home-hero-float": "home-hero-float 5.2s ease-in-out infinite",
        "home-hero-float-alt": "home-hero-float-alt 6.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
