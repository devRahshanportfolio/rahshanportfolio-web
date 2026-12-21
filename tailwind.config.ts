import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#eff0e9",
        "cream-light": "#fafafa",
        teal: {
          deep: "#364e4f",
          dark: "#263839",
        },
        ink: {
          DEFAULT: "#212727",
          muted: "#4d5051",
          subtle: "#888888",
        },
        obsidian: "#0e0d0b",
        cobalt: {
          DEFAULT: "#165ff8",
          hover: "#1f7ddb",
        },
        stone: {
          warm: "#e8e2df",
          border: "#d9d9d9",
        },
      },
      fontFamily: {
        display: ["var(--font-oswald)", "Oswald", "sans-serif"],
        sans: ["var(--font-geist)", "Geist", "var(--font-inter)", "Inter", "sans-serif"],
        mono: ["var(--font-roboto-mono)", "Roboto Mono", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

