import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        right: "#16a34a",
        wrong: "#dc2626",
      },
    },
  },
  plugins: [],
} satisfies Config;
