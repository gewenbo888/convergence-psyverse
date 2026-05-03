import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#0F1117",
        ink2: "#15171F",
        paper: "#E5DFD3",
        lichen: "#A8B968",
        amber: "#C9A86A",
        rust: "#A34A4A",
        graphite: "#1B1E29",
        smoke: "#2A2D3A",
        ash: "#6E7184",
        bone: "#A39E91",
      },
      fontFamily: {
        display: ["var(--font-plex-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-plex-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "slow-in": "slowIn 1.2s ease-out forwards",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slowIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
