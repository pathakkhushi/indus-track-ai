import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Railway-specific colors
        signal: {
          red: "hsl(var(--signal-red))",
          amber: "hsl(var(--signal-amber))",
          green: "hsl(var(--signal-green))",
        },
        railway: {
          blue: "hsl(var(--railway-blue))",
          "blue-dark": "hsl(var(--railway-blue-dark))",
          orange: "hsl(var(--railway-orange))",
        },
        train: {
          express: "hsl(var(--train-express))",
          freight: "hsl(var(--train-freight))",
          passenger: "hsl(var(--train-passenger))",
        },
        status: {
          normal: "hsl(var(--status-normal))",
          warning: "hsl(var(--status-warning))",
          critical: "hsl(var(--status-critical))",
          maintenance: "hsl(var(--status-maintenance))",
        },
        "control-panel": {
          bg: "hsl(var(--control-panel-bg))",
          border: "hsl(var(--control-panel-border))",
        },
        "track-line": "hsl(var(--track-line))",
        ai: {
          primary: "hsl(var(--ai-primary))",
          secondary: "hsl(var(--ai-secondary))",
        },
        weather: {
          clear: "hsl(var(--weather-clear))",
          rain: "hsl(var(--weather-rain))",
          fog: "hsl(var(--weather-fog))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
        keyframes: {
          "accordion-down": {
            from: {
              height: "0",
            },
            to: {
              height: "var(--radix-accordion-content-height)",
            },
          },
          "accordion-up": {
            from: {
              height: "var(--radix-accordion-content-height)",
            },
            to: {
              height: "0",
            },
          },
          "slide-in": {
            "0%": { transform: "translateX(-100%)", opacity: "0" },
            "100%": { transform: "translateX(0)", opacity: "1" },
          },
          "fade-in": {
            "0%": { opacity: "0", transform: "translateY(10px)" },
            "100%": { opacity: "1", transform: "translateY(0)" },
          },
          "train-move": {
            "0%": { transform: "translateX(0)" },
            "100%": { transform: "translateX(100%)" },
          },
          "glow": {
            "0%": { boxShadow: "0 0 5px hsl(var(--ai-primary))" },
            "100%": { boxShadow: "0 0 20px hsl(var(--ai-primary)), 0 0 30px hsl(var(--ai-primary))" },
          },
          "data-flow": {
            "0%": { transform: "translateX(-100%)" },
            "100%": { transform: "translateX(400%)" },
          },
        },
        animation: {
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
          "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          "slide-in": "slide-in 0.5s ease-out",
          "fade-in": "fade-in 0.3s ease-out",
          "train-move": "train-move 10s linear infinite",
          "glow": "glow 2s ease-in-out infinite alternate",
          "data-flow": "data-flow 3s linear infinite",
        },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
