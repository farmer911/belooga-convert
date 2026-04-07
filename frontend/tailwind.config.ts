import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Design Thinking: Forbidding Purple! Using Acid Green & Brutalist Black
        background: "#0a0a0a",
        foreground: "#ededed",
        brand: {
          acid: "#c8ff00", // Not a standard SaaS blue. Sharp, high-contrast, energetic.
          dark: "#121212",
        }
      },
      borderRadius: {
        // Geometry Choice: Sharp and minimalist (0px-2px) - avoiding the safe 8px bento trap.
        DEFAULT: '0px',
        md: '2px',
        lg: '4px',
      }
    },
  },
  plugins: [],
};
export default config;
