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
        // Aurora Beauty Soft Petal Pink & Rose Palette (from user reference image)
        royal: {
          burgundy: "#3A1727",
          berry: "#8A246B",
          deep: "#D87498",
          rose: "#EEA4BD",
          dusty: "#DF8CA7",
          primary: "#F7A7C2",
          pink: "#F7A7C2",
          blush: "#FDEBF2",
          soft: "#FEF2F6",
          dark: "#231F20",
          muted: "#5E5055",
        },
        pink: {
          DEFAULT: "#F7A7C2",
          primary: "#F7A7C2",
          blush: "#FDEBF2",
          rose: "#EEA4BD",
          dusty: "#DF8CA7",
          deep: "#D87498",
          burgundy: "#3A1727",
          berry: "#8A246B",
          bg: "#FEF2F6",
          dark: "#231F20",
          muted: "#5E5055",
          border: "#FED4E0",
        },
        // Mapped legacy tokens for seamless backward & forward harmony
        ivory: {
          DEFAULT: "#FEF2F6",
          50: "#FFFFFF",
          100: "#FEF2F6",
          200: "#FDEBF2",
          300: "#FED4E0",
        },
        gold: {
          DEFAULT: "#F7A7C2",
          light: "#FDEBF2",
          dark: "#D87498",
          deep: "#8A246B",
        },
        espresso: {
          DEFAULT: "#231F20",
          light: "#3A1727",
          dark: "#1A1517",
          muted: "#5E5055",
        },
        rose: {
          DEFAULT: "#EEA4BD",
          light: "#FDEBF2",
          dark: "#D87498",
        },
        sage: {
          DEFAULT: "#D87498",
          light: "#EEA4BD",
          dark: "#8A246B",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Manrope", "Inter", "sans-serif"],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(58, 23, 39, 0.08)',
        'luxury-hover': '0 16px 40px -10px rgba(58, 23, 39, 0.14)',
        'pink-glow': '0 6px 20px rgba(247, 167, 194, 0.45)',
        'gold-glow': '0 6px 20px rgba(247, 167, 194, 0.45)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out forwards',
        slideUp: 'slideUp 0.8s ease-out forwards',
      },
    },
  },
  plugins: [],
};
export default config;
