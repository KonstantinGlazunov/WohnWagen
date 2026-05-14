import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        "wmh-float": {
          "0%, 100%": { transform: "translate(-50%, 0px)" },
          "50%": { transform: "translate(-50%, 18px)" }
        },
        "wmh-drift": {
          "0%, 100%": { transform: "translate(0px, 0px)" },
          "50%": { transform: "translate(-22px, -12px)" }
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        "blob": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(-10px, 6px) scale(1.04)" },
          "66%": { transform: "translate(8px, -8px) scale(0.98)" }
        }
      },
      animation: {
        "wmh-float": "wmh-float 14s ease-in-out infinite",
        "wmh-drift": "wmh-drift 18s ease-in-out infinite",
        "fade-in-up": "fade-in-up 800ms ease-out both",
        "slide-in-right": "slide-in-right 900ms ease-out both",
        "slide-in-left": "slide-in-left 900ms ease-out both",
        "blob": "blob 8s ease-in-out infinite"
      },
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          200: "#b7deff",
          300: "#86c9ff",
          400: "#4aa9ff",
          500: "#1f86ff",
          600: "#0b66ee",
          700: "#0a52c1",
          800: "#0f469c",
          900: "#123d7d",
          950: "#0b2348"
        }
      }
    }
  },
  plugins: [typography]
} satisfies Config;
