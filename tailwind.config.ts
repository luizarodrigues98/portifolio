import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      colors: {
        bg: "#050810",
        surface: "#0d1117",
        border: "#1e2530",
        neon: "#00f5c4",
        pink: "#f000b8",
        blue: "#3b82f6",
        muted: "#8892a4",
        text: "#e2e8f0",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "slide-right": "slideRight 0.5s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        slideRight: {
          "0%": { width: "0%" },
          "100%": { width: "var(--skill-width)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
