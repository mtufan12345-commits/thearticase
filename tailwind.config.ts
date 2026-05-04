import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: {
            900: '#1A0533',
            800: '#2D0A5E',
            700: '#4C1D95',
            600: '#6B21A8',
            500: '#8B5CF6',
            400: '#A855F7',
            300: '#C084FC',
            200: '#DDD6FE',
            100: '#EDE9FE',
            50: '#F5F3FF',
          },
          pink: {
            600: '#DB2777',
            500: '#EC4899',
            400: '#F472B6',
            300: '#F9A8D4',
            200: '#FBCFE8',
            100: '#FCE7F3',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1A0533, #6B21A8, #EC4899)',
        'cta-gradient': 'linear-gradient(135deg, #EC4899, #A855F7)',
        'card-gradient': 'linear-gradient(135deg, #F5F3FF, #FCE7F3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
