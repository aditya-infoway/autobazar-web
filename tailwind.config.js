/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B3D91', // main blue (same blue as the AutoBid site)
          muted: '#2F5FB3',
          light: '#EFF6FF',
        },
        ink: '#111827',
        'primary-blue': {
          DEFAULT: '#0B3D91', // every bg-primary-blue / text-primary-blue / border-primary-blue uses this
          end: '#082C6C',
        },
        'primary-red': {
          DEFAULT: '#E20A17',
          end: '#B5060F',
        },
        'bg-yellow': '#FBF8DD',
        // Page backgrounds: change these two values to re-color the whole site
        'surface-dark': '#203B5C', // dark blue band
        'surface-card': '#FFFFFF', // white band
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elevated:
          '0 10px 40px -10px rgba(15, 23, 42, 0.12), 0 4px 12px -4px rgba(15, 23, 42, 0.08)',
        'elevated-lg':
          '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 10px 20px -10px rgba(0, 0, 0, 0.1)',
        'inner-soft': 'inset 0 2px 6px rgba(255,255,255,0.6)',
      },
      keyframes: {
        'ken-burns': {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.08) translate(-1.5%, -1%)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'ken-burns': 'ken-burns 14s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
      fontSize: {
        'h1': ['28px', { lineHeight: '1.3', fontWeight: '700', letterSpacing: '0' }],
        'h1-lg': ['36px', { lineHeight: '1.3', fontWeight: '700', letterSpacing: '0' }],
        'h2': ['24px', { lineHeight: '1.4', fontWeight: '700' }],
        'h2-lg': ['28px', { lineHeight: '1.4', fontWeight: '700' }],
        'h3': ['20px', { lineHeight: '1.5', fontWeight: '700' }],
        'h3-lg': ['22px', { lineHeight: '1.5', fontWeight: '700' }],
        'card-title': ['18px', { lineHeight: '1.5', fontWeight: '600' }],
        'body': ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-lg': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}