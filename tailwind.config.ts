import type { Config } from "tailwindcss";

const config: Partial<Config> = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
};

export default config;
