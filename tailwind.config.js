/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#16A34A",
          400: "#22C55E",
          500: "#16A34A",
          600: "#15803D",
          700: "#166534",
        },
        danger: {
          DEFAULT: "#DC2626",
          400: "#EF4444",
          500: "#DC2626",
          600: "#B91C1C",
          700: "#991B1B",
        },
        accent: {
          DEFAULT: "#F59E0B",
          300: "#FBBF24",
          400: "#F59E0B",
          500: "#D97706",
          600: "#B45309",
        },
        bg: "#0F172A",
        surface: "#1E293B",
        muted: "#334155",
        textPrimary: "#F8FAFC",
        textSecondary: "#94A3B8",
        textDisabled: "#475569",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.25)",
        elevate: "0 4px 14px rgba(0,0,0,0.35)",
        "glow-accent":
          "0 0 0 1px rgba(245,158,11,0.25), 0 6px 18px rgba(245,158,11,0.22)",
        "glow-primary":
          "0 0 0 1px rgba(34,197,94,0.25), 0 6px 18px rgba(22,163,74,0.22)",
        "glow-danger":
          "0 0 0 1px rgba(239,68,68,0.25), 0 6px 18px rgba(220,38,38,0.22)",
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, #16A34A 0%, #22C55E 100%)",
        "gradient-cta":
          "linear-gradient(135deg, #DC2626 0%, #F59E0B 100%)",
      },
      borderRadius: {
        "2xl": "0.875rem",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "MuseoModerno",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
