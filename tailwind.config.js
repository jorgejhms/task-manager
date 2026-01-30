/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Dracula background */
        background: "#282a36",
        foreground: "#f8f8f2",
        
        bg: {
          primary: "#282a36",
          secondary: "#1e1f29",
          tertiary: "#44475a",
        },
        
        fg: {
          primary: "#f8f8f2",
          secondary: "#6272a4",
          tertiary: "#44475a",
        },
        
        /* Dracula accents */
        dracula: {
          cyan: "#8be9fd",
          pink: "#ff79c6",
          purple: "#bd93f9",
          red: "#ff5555",
          orange: "#ffb86c",
          yellow: "#f1fa8c",
          green: "#50fa7b",
        },
        
        /* VERDE LIMA - Accent principal de Jorge */
        accent: {
          primary: "#50fa7b",
          glow: "rgba(80, 250, 123, 0.5)",
        },
        
        /* Synthwave effects */
        neon: {
          shadow: "rgba(80, 250, 123, 0.5)",
          grid: "rgba(80, 250, 123, 0.1)",
          scanline: "rgba(0, 0, 0, 0.5)",
        },
        
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        glow: "0 0 10px rgba(80, 250, 123, 0.5)",
        "glow-lg": "0 0 20px rgba(80, 250, 123, 0.5)",
        "neon": "0 0 10px var(--accent-glow), 0 0 20px var(--accent-glow), 0 0 30px var(--accent-glow)",
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(80, 250, 123, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(80, 250, 123, 0.1) 1px, transparent 1px)",
        "scanline-gradient": "linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2))",
      },
      backgroundSize: {
        grid: "20px 20px",
        scanline: "100% 4px",
      },
      fontFamily: {
        mono: ["'Fira Code'", "'JetBrains Mono'", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      textShadow: {
        glow: "0 0 10px rgba(80, 250, 123, 0.5)",
        "neon": "0 0 10px var(--accent-glow), 0 0 20px var(--accent-glow)",
      },
    },
  },
  plugins: [],
}
