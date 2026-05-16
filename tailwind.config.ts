import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#172026",
        field: "#f6f3ea",
        mint: "#0f9f8f",
        ember: "#ff6b4a",
        gold: "#f2b84b",
        plum: "#6f4bc1"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 32, 38, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
