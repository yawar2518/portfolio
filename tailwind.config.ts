import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050811",
          surface: "#0E1320",
          elevated: "#161D2D",
        },
        border: {
          DEFAULT: "#1E2A3F",
          subtle: "#131A28",
        },
        ink: {
          DEFAULT: "#F4F4F0",
          muted: "#94A3B8",
          dim: "#64748B",
        },
        amber: {
          DEFAULT: "#FFB547",
          glow: "#FFA726",
        },
        fiber: {
          DEFAULT: "#00D4FF",
          dim: "#0891B2",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
      },
      animation: {
        "fade-in": "fade-in 0.8s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
