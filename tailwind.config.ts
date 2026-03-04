import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        gezondheid: '#10b981',
        business: '#3b82f6',
        dmci: '#8b5cf6',
        maatschappij: '#f59e0b',
        onderwijs: '#ec4899',
        techniek: '#ef4444',
      },
    },
  },
  plugins: [],
} satisfies Config
