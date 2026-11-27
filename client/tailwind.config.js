/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      colors: {
        base: "#090b0f",

        surface: "#11161c",

        elevated: "#171e26",

        hover: "#202935",

        accent: {
          DEFAULT: "#3b82f6",

          secondary: "#8b5cf6",

          hover: "#60a5fa",

          muted: "rgba(59,130,246,.12)",
        },

        border: {
          subtle: "rgba(255,255,255,.04)",

          DEFAULT: "rgba(255,255,255,.06)",

          active: "rgba(139,92,246,.55)",
        },

        text: {
          primary: "#f3f4f6",

          secondary: "#94a3b8",

          muted: "#64748b",
        },
      },

      fontFamily: {
        sans: ["Inter", "system-ui"],

        mono: ["JetBrains Mono", "monospace"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },

      borderRadius: {
        xl: "18px",

        "2xl": "24px",

        "3xl": "30px",
      },

      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,.35)",

        glow: "0 0 30px rgba(59,130,246,.35)",

        soft: "0 15px 45px rgba(0,0,0,.25)",

        premium: "0 22px 60px rgba(0,0,0,.38)",
      },

      backgroundImage: {
        primary: "linear-gradient(90deg,#3b82f6,#8b5cf6)",

        card: "linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.018))",
      },
    },
  },

  plugins: [],
};
