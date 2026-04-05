import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary-fixed-dim": "#b1ceb2",
        "on-surface-variant": "#e0bfba",
        "error-container": "#93000a",
        "tertiary-fixed-dim": "#d7c4a4",
        "on-primary-container": "#ffded9",
        "surface-bright": "#3a3939",
        "surface": "#131313",
        "surface-container-highest": "#353534",
        "inverse-on-surface": "#313030",
        "on-secondary-container": "#a0bca1",
        "primary": "#ffb4a9",
        "on-tertiary-fixed-variant": "#52452d",
        "on-surface": "#e5e2e1",
        "primary-container": "#b83a2d",
        "on-error-container": "#ffdad6",
        "inverse-surface": "#e5e2e1",
        "outline": "#a78a86",
        "outline-variant": "#59413e",
        "surface-container": "#201f1f",
        "on-error": "#690005",
        "error": "#ffb4ab",
        "inverse-primary": "#ad3226",
        "on-primary-fixed-variant": "#8b1911",
        "surface-tint": "#ffb4a9",
        "surface-variant": "#353534",
        "on-tertiary-fixed": "#241a06",
        "on-secondary-fixed": "#08200e",
        "tertiary-fixed": "#f4e0bf",
        "on-primary-fixed": "#410000",
        "surface-container-lowest": "#0e0e0e",
        "on-primary": "#690001",
        "secondary-fixed": "#cdeacd",
        "on-secondary": "#1d3622",
        "tertiary-container": "#73654a",
        "on-tertiary": "#3a2f18",
        "background": "#131313",
        "secondary-container": "#334d37",
        "primary-fixed": "#ffdad5",
        "secondary": "#b1ceb2",
        "on-background": "#e5e2e1",
        "surface-dim": "#131313",
        "tertiary": "#d7c4a4",
        "on-tertiary-container": "#f7e3c2",
        "primary-fixed-dim": "#ffb4a9",
        "surface-container-high": "#2a2a2a",
        "surface-container-low": "#1c1b1b",
        "on-secondary-fixed-variant": "#334d37"
      },
      fontFamily: {
        "headline": ["Space Grotesk", "sans-serif"],
        "body": ["Manrope", "sans-serif"],
        "label": ["Manrope", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem", 
        "lg": "0.5rem", 
        "xl": "0.75rem", 
        "full": "9999px"
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
};
export default config;
