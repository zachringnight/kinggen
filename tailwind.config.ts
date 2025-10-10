import type { Config } from "tailwindcss";


export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1d4ed8", // adjust to match brand
          accent: "#9333ea"
        }
      },
      fontFamily: {
        // The names must match what Adobe Fonts exposes; we’ll set CSS in globals
        heading: ["Cera Pro", "Archivo", "ui-sans-serif", "system-ui"],
        body: ["Archivo", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
} satisfies Config;
