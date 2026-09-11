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
        ink: "#0B0706",
        cocoa: {
          950: "#140C08",
          900: "#1D120C",
          800: "#2B1A12",
          700: "#3B2418",
          600: "#4E3123",
        },
        cream: {
          50: "#FBF7F1",
          100: "#F6EFE6",
          200: "#EADFCE",
          300: "#DBCAB0",
        },
        gold: {
          400: "#D8BC7C",
          500: "#C8A45C",
          600: "#A9873F",
        },
        velvet: "#8E1F2F",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
