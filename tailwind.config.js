/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "inverse-primary": "#006e16",
              "secondary-container": "#00e3fd",
              "on-primary-container": "#007117",
              "on-secondary-fixed": "#001f24",
              "on-secondary": "#00363d",
              "on-surface-variant": "#b9ccb2",
              "on-tertiary-fixed": "#1d1d00",
              "primary-container": "#00ff41",
              "secondary": "#bdf4ff",
              "on-primary-fixed-variant": "#00530e",
              "surface-variant": "#353534",
              "error-container": "#93000a",
              "background": "#131313",
              "tertiary-container": "#e4e400",
              "surface-container": "#201f1f",
              "surface-container-high": "#2a2a2a",
              "surface-container-low": "#1c1b1b",
              "on-secondary-container": "#00616d",
              "on-primary-fixed": "#002203",
              "on-tertiary": "#323200",
              "on-surface": "#e5e2e1",
              "primary": "#ebffe2",
              "on-error-container": "#ffdad6",
              "inverse-on-surface": "#313030",
              "on-tertiary-container": "#646400",
              "error": "#ffb4ab",
              "secondary-fixed": "#9cf0ff",
              "on-tertiary-fixed-variant": "#494900",
              "outline-variant": "#3b4b37",
              "tertiary-fixed": "#eaea00",
              "surface": "#131313",
              "surface-container-lowest": "#0e0e0e",
              "on-primary": "#003907",
              "primary-fixed-dim": "#00e639",
              "secondary-fixed-dim": "#00daf3",
              "tertiary-fixed-dim": "#cdcd00",
              "surface-dim": "#131313",
              "surface-container-highest": "#353534",
              "inverse-surface": "#e5e2e1",
              "primary-fixed": "#72ff70",
              "on-secondary-fixed-variant": "#004f58",
              "outline": "#84967e",
              "on-background": "#e5e2e1",
              "on-error": "#690005",
              "surface-tint": "#00e639",
              "surface-bright": "#393939",
              "tertiary": "#fffea8"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "gutter": "16px",
              "margin": "20px",
              "container-padding": "12px",
              "unit": "4px"
      },
      "fontFamily": {
              "body-lg": ["Inter", "sans-serif"],
              "label-mono": ["Space Grotesk", "monospace"],
              "headline-md": ["Space Grotesk", "sans-serif"],
              "body-md": ["Inter", "sans-serif"],
              "headline-lg": ["Space Grotesk", "sans-serif"]
      },
      "fontSize": {
              "body-lg": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
              "label-mono": ["12px", {"lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "500"}],
              "headline-md": ["24px", {"lineHeight": "1.2", "fontWeight": "600"}],
              "body-md": ["14px", {"lineHeight": "1.5", "fontWeight": "400"}],
              "headline-lg": ["32px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}]
      }
    },
  },
  plugins: [],
}
