// Tailwind v4 uses CSS-first config. This file is for IDE support only.
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
} satisfies Config;
