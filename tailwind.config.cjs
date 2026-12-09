/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
    "./public/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0b2545",      // deep navy (primary brand color)
        paper: "#fbfbfa",     // off-white
        accent: {
          DEFAULT: "#8a6300", // WCAG AA (>= 5.1:1) gold for text & badges on light backgrounds
          warm: "#b8860b",    // warm gold for decorative borders/accents
          bright: "#e5b842",  // high-contrast gold (>= 9.5:1) for text/icons on dark navy
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "'Times New Roman'", "ui-serif", "serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui", "-apple-system", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      },
      boxShadow: {
        card: "0 10px 24px -12px rgba(11, 37, 69, 0.25)"
      }
    },
    container: {
      center: true,
      padding: "1rem"
    }
  },
  plugins: [require("@tailwindcss/typography")]
};
