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
        pokemon: {
          blue: "#3B4CCA",
          yellow: "#FFDE00",
          gold: "#FFD700",
          red: "#FF0000",
          dark: "#1a1a2e",
          darker: "#0f0f23",
        },
      },
      animation: {
        "bounce-slow": "bounce 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
