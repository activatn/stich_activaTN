/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface": "#fbf9f8",
        "on-background": "#1b1c1c",
        "background": "#fbf9f8",
        "error": "#ba1a1a",
        "surface-container-high": "#eae8e7",
        "primary": "#c4007b",
        "primary-container": "#c4007b",
        "on-primary": "#ffffff",
        "secondary": "#911b7d",
        "secondary-container": "#911b7d",
        "on-secondary": "#ffffff",
        "tertiary": "#4e4e4e",
        "tertiary-container": "#666666",
        "on-surface": "#1b1c1c",
        "on-surface-variant": "#584049",
        "surface-variant": "#e4e2e2",
        "surface-dim": "#dbdad9",
        "surface-container": "#efeded",
        "surface-container-low": "#f5f3f3",
        "surface-container-highest": "#e4e2e2",
        "outline-variant": "#dfbec9",
        "outline": "#8c6f7a",
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        headline: ["Raleway", "sans-serif"],
        body: ["Roboto", "sans-serif"],
        label: ["Roboto", "sans-serif"],
      }
    },
  },
  plugins: [],
}
