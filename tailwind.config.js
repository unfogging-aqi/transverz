/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Geist Variable"',
          '"DM Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
        display: [
          '"Geist Variable"',
          '"DM Sans"',
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          '"SF Mono"',
          '"Fira Code"',
          "monospace",
        ],
      },
      colors: {
        "bg-primary": "var(--color-bg-primary)",
        "bg-primary-hover": "var(--color-bg-primary-hover)",
        "bg-primary-active": "var(--color-bg-primary-active)",
        "bg-secondary": "var(--color-bg-secondary)",
        "bg-success": "var(--color-bg-success)",
        "bg-success-disabled": "var(--color-bg-success-disabled)",
        "bg-warning": "var(--color-bg-warning)",
        "bg-warning-disabled": "var(--color-bg-warning-disabled)",
        "bg-danger": "var(--color-bg-danger)",
        "bg-danger-disabled": "var(--color-bg-danger-disabled)",
        "bg-info": "var(--color-bg-info)",
        "bg-info-disabled": "var(--color-bg-info-disabled)",
        "bg-page": "var(--color-bg-page)",
        "bg-surface": "var(--color-bg-surface)",
        "bg-surface-hover": "var(--color-bg-surface-hover)",
        "bg-brand-surface": "var(--color-bg-brand-surface)",
        "bg-disabled-surface": "var(--color-bg-disabled-surface)",
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-placeholder": "var(--color-text-placeholder)",
        "text-brand": "var(--color-text-brand)",
        "text-inverse": "var(--color-text-inverse)",
        "border-default": "var(--color-border-default)",
        "border-emphasis": "var(--color-border-emphasis)",
        "border-brand": "var(--color-border-brand)",
        "border-subtle": "var(--color-border-subtle)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
      },
      keyframes: {
        "waveform-bar": {
          "0%, 100%": { transform: "scaleY(0.35)", opacity: "0.65" },
          "50%": { transform: "scaleY(1)", opacity: "1" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "waveform-bar": "waveform-bar 1s ease-in-out infinite",
        "fade-in": "fade-in 240ms ease-out",
      },
    },
  },
  plugins: [],
};
