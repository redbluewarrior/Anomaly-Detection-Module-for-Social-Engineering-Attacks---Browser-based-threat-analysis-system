import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  darkMode: "class",
  plugins: [
    heroui({
      layout: {
        dividerWeight: "1px", 
        disabledOpacity: 0.45, 
        fontSize: {
          tiny: "0.75rem",
          small: "0.875rem",
          medium: "0.9375rem",
          large: "1.125rem",
        },
        lineHeight: {
          tiny: "1rem", 
          small: "1.25rem", 
          medium: "1.5rem", 
          large: "1.75rem", 
        },
        radius: {
          small: "6px", 
          medium: "8px", 
          large: "12px", 
        },
        borderWidth: {
          small: "1px", 
          medium: "1px", 
          large: "2px", 
        },
      },
      themes: {
        light: {
          colors: {
            background: {
              DEFAULT: "#0a0a0a"
            },
            content1: {
              DEFAULT: "#111111",
              foreground: "#f0f0f0"
            },
            content2: {
              DEFAULT: "#1a1a1a",
              foreground: "#e0e0e0"
            },
            content3: {
              DEFAULT: "#222222",
              foreground: "#d0d0d0"
            },
            content4: {
              DEFAULT: "#2a2a2a",
              foreground: "#c0c0c0"
            },
            divider: {
              DEFAULT: "rgba(255, 255, 255, 0.1)"
            },
            focus: {
              DEFAULT: "#3694FF"
            },
            foreground: {
              DEFAULT: "#f0f0f0"
            },
            primary: {
              50: "#e6f1ff",
              100: "#cce3ff",
              200: "#99c7ff",
              300: "#66aaff",
              400: "#3694ff",
              500: "#0072f5",
              600: "#005bc4",
              700: "#004493",
              800: "#002e62",
              900: "#001731",
              DEFAULT: "#3694ff",
              foreground: "#000000"
            },
            danger: {
              DEFAULT: "#ff4d4f",
              foreground: "#ffffff"
            },
            success: {
              DEFAULT: "#52c41a",
              foreground: "#ffffff"
            },
            warning: {
              DEFAULT: "#faad14",
              foreground: "#000000"
            }
          }
        },
        dark: {
          colors: {
            background: {
              DEFAULT: "#0a0a0a"
            },
            content1: {
              DEFAULT: "#111111",
              foreground: "#f0f0f0"
            },
            content2: {
              DEFAULT: "#1a1a1a",
              foreground: "#e0e0e0"
            },
            content3: {
              DEFAULT: "#222222",
              foreground: "#d0d0d0"
            },
            content4: {
              DEFAULT: "#2a2a2a",
              foreground: "#c0c0c0"
            },
            divider: {
              DEFAULT: "rgba(255, 255, 255, 0.1)"
            },
            focus: {
              DEFAULT: "#3694FF"
            },
            foreground: {
              DEFAULT: "#f0f0f0"
            },
            primary: {
              50: "#e6f1ff",
              100: "#cce3ff",
              200: "#99c7ff",
              300: "#66aaff",
              400: "#3694ff",
              500: "#0072f5",
              600: "#005bc4",
              700: "#004493",
              800: "#002e62",
              900: "#001731",
              DEFAULT: "#3694ff",
              foreground: "#000000"
            },
            danger: {
              DEFAULT: "#ff4d4f",
              foreground: "#ffffff"
            },
            success: {
              DEFAULT: "#52c41a",
              foreground: "#ffffff"
            },
            warning: {
              DEFAULT: "#faad14",
              foreground: "#000000"
            }
          }
        }
      }
    })
  ]
}
