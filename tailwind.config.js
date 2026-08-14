/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060E1C",
          900: "#0B1F3A",
          850: "#0E2545",
          800: "#122B52",
          700: "#1A3A6B",
        },
        electric: {
          600: "#2F6FED",
          500: "#3B7BFF",
          400: "#5B93FF",
        },
        cyan: {
          400: "#3FD6E8",
          300: "#7CE6F0",
        },
        gold: {
          500: "#D9A441",
          400: "#E8BB63",
        },
        ink: {
          900: "#0E1621",
          700: "#3A4658",
          500: "#5C6B80",
        },
        mist: {
          50: "#F6F8FB",
          100: "#EEF2F7",
          200: "#E2E8F0",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,58,0.06), 0 8px 24px -8px rgba(11,31,58,0.12)",
        "card-hover": "0 4px 8px rgba(11,31,58,0.08), 0 16px 40px -12px rgba(11,31,58,0.18)",
      },
      animation: {
        dash: "dash 3.5s linear infinite",
        "spin-slow": "spin 18s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "-200" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
