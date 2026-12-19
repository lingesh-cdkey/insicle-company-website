/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#12304F',
          deep: '#0B2036',
          light: '#1B416A',
        },
        royal: {
          DEFAULT: '#1E5EFF',
          hover: '#174CE0',
        },
        sky: {
          DEFAULT: '#4DA3FF',
          light: '#7BB9FF',
        },
        ice: {
          DEFAULT: '#EAF3FF',
          soft: '#F4F9FF',
        },
        brand: {
          white: '#FFFFFF',
          text: '#5B6B7F',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        'blue-sm': '0 4px 16px -2px rgba(30, 94, 255, 0.08)',
        'blue-md': '0 10px 30px -6px rgba(18, 48, 79, 0.12)',
        'blue-lg': '0 20px 45px -10px rgba(30, 94, 255, 0.18)',
        'blue-glow': '0 0 28px rgba(77, 163, 255, 0.35)',
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(135deg, #12304F 0%, #1E5EFF 100%)',
        'sky-gradient': 'linear-gradient(135deg, #1E5EFF 0%, #4DA3FF 100%)',
        'navy-gradient': 'linear-gradient(135deg, #12304F 0%, #1E5EFF 100%)',
        'hero-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #EAF3FF 100%)',
      },
    },
  },
  plugins: [],
};
