import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: "#0B0F1F", 800: "#141A2E", 700: "#1F2A44" },
        mint: { DEFAULT: "#20DFA8", soft: "#A7F3DC", tint: "#D5F5EA", deep: "#087F65" },
        electric: { DEFAULT: "#477BFF", deep: "#2C5BD9", ice: "#EAF0FF" },
        cloud: "#F8FAFC",
        ink: { DEFAULT: "#0B0F1F", soft: "#475569", mute: "#64748B" },
        mist: "#94A3B8",
        warn: { DEFAULT: "#F5A524", tint: "#FEF3C7", ink: "#92400E" },
        danger: { DEFAULT: "#F0506E", tint: "#FFE4E6", ink: "#9F1239" },
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        soft: "0 16px 40px rgba(71,123,255,0.10)",
        lift: "0 20px 50px rgba(11,15,31,0.18)",
        glow: "0 0 40px rgba(32,223,168,0.25)",
      },
      maxWidth: { site: "80rem" },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 40s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
