export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "node_modules/daisyui/dist/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        teal: {
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
        },
      },
      boxShadow: {
        glow: '0 30px 80px rgba(99, 102, 241, 0.12)',
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    styled: true,
    themes: [
      {
        modern: {
          primary: '#6366F1',
          secondary: '#14B8A6',
          accent: '#EC4899',
          neutral: '#111827',
          'base-100': '#F8FAFC',
          'base-200': '#E2E8F0',
          'base-300': '#CBD5E1',
          'base-content': '#0F172A',
          info: '#93C5FD',
          success: '#34D399',
          warning: '#FBBF24',
          error: '#F87171',
        },
      },
      'dark',
    ],
    base: true,
    utils: true,
    logs: false,
  },
}
