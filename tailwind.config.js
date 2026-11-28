/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#131313",
        "surface-dim": "#131313",
        "surface-bright": "#3a3939",
        "surface-container-lowest": "#0e0e0e",
        "surface-container-low": "#1c1b1b",
        "surface-container": "#201f1f",
        "surface-container-high": "#2a2a2a",
        "surface-container-highest": "#353534",
        "surface-variant": "#353534",
        background: "#131313",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#c4c7c8",
        "on-background": "#e5e2e1",
        primary: "#ffffff",
        "on-primary": "#2f3131",
        "primary-container": "#e2e2e2",
        "on-primary-container": "#636565",
        secondary: "#c7c6c6",
        "on-secondary": "#2f3131",
        "secondary-container": "#484949",
        "on-secondary-container": "#b8b8b8",
        outline: "#8e9192",
        "outline-variant": "#444748",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        headline: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
