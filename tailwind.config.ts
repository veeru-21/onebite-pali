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
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Brand palette
        flame: {
          DEFAULT: "#FF5722",
          50: "#FFF3E0",
          100: "#FFE0B2",
          500: "#FF5722",
          600: "#F4511E",
          700: "#E64A19",
        },
        cheese: {
          DEFAULT: "#FFB703",
          400: "#FFCA28",
          500: "#FFB703",
          600: "#FFA000",
        },
        charcoal: {
          DEFAULT: "#18181B",
          800: "#27272A",
          900: "#18181B",
        },
        offwhite: "#FAFAFA",
        veg: "#22C55E",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 30px rgba(255,87,34,0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
