import forms from "@tailwindcss/forms"
import typography from "@tailwindcss/typography"
import aspectRatio from "@tailwindcss/aspect-ratio"
import containerQueries from "@tailwindcss/container-queries"

export default {
  content: [
    "./src/**/*.{vue,js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{vue,js,ts}",
    "./src/layouts/**/*.{vue,js,ts}",
    "./src/pages/**/*.{vue,js,ts}",
    "./app/**/*.{vue,js,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Vazir", "ui-sans-serif", "system-ui"],
      },
      colors: {
        primary: "#2563eb",
        secondary: "#9333ea",
        neutral: "#64748b",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(31, 38, 135, 0.2)",
      },
      backdropBlur: {
        glass: "12px",
      },
    },
  },
  plugins: [forms, typography, aspectRatio, containerQueries],
}
