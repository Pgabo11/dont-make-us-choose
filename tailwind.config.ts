import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#fff7ed",
        fire: "#ef4444",
        gold: "#f59e0b"
      }
    }
  },
  plugins: []
};

export default config;
