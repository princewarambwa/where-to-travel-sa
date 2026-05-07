import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cape Town–rooted palette: ocean × sandstone × fynbos × protea
        ink: {
          DEFAULT: "#0e1a23",
          soft: "#1c2a35",
          mute: "#516472",
        },
        sand: {
          50: "#fbf6ee",
          100: "#f3ead8",
          200: "#e6d2a8",
          300: "#d6b576",
          400: "#c89a4a",
          500: "#a87a2d",
        },
        atlantic: {
          50: "#eef6f8",
          100: "#d3e6ec",
          200: "#a3c8d4",
          300: "#6ba6b9",
          400: "#3a8095",
          500: "#1f5d72",
          600: "#16475a",
          700: "#0f3344",
        },
        fynbos: {
          400: "#5a8a4a",
          500: "#3f6c33",
        },
        protea: {
          400: "#d97864",
          500: "#b8523c",
        },
        cream: "#fbf7f0",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
