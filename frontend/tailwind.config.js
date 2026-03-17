/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1D4ED8",
        secondary: "#2563EB",
        background: "#F9FAFB",
        surface: "#FFFFFF",
        text: "#111827",
        textSecondary: "#6B7280",
        error: "#DC2626",
        success: "#16A34A",
        warning: "#F59E0B",
      },
    },
  },
  plugins: [],
}