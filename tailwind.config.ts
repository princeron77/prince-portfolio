import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0a0a",
          subtle: "#111111",
          elevated: "#151515",
        },
        fg: {
          DEFAULT: "#ededed",
          muted: "#8a8a8a",
          dim: "#5a5a5a",
        },
        border: {
          DEFAULT: "#1f1f1f",
          hover: "#2a2a2a",
        },
        accent: {
          DEFAULT: "#4ade80",
          dim: "#22c55e",
          glow: "rgba(74, 222, 128, 0.15)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
      },
      animation: {
        "pulse-subtle": "pulse-subtle 2.5s ease-in-out infinite",
        "cursor-blink": "cursor-blink 1.1s step-end infinite",
        "scroll-x": "scroll-x 40s linear infinite",
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(74, 222, 128, 0.4)" },
          "50%": { opacity: "0.85", boxShadow: "0 0 0 6px rgba(74, 222, 128, 0)" },
        },
        "cursor-blink": {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
