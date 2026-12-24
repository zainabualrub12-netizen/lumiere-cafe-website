/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // deep midnight navy ramp
        night: {
          400: '#2E3D5C',
          500: '#212D49',
          600: '#182239',
          700: '#111A2E',
          800: '#0C1424',
          900: '#080E1B',
          950: '#050912',
        },
        champagne: {
          300: '#F0DDB0',
          400: '#E5C98C',
          500: '#D4B36A',
          600: '#B8944E',
        },
        lavender: {
          200: '#D9CFF0',
          300: '#BFB2E4',
          400: '#A795D4',
          500: '#8C7BBF',
        },
        mist: '#A9B4CF', // muted text on dark
        ember: '#C97B6D', // error tone (muted)
        moss: '#7FA98C', // success tone (muted)
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(30px, -40px) scale(1.15)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        sealReveal: {
          '0%': { opacity: '0', transform: 'rotateY(90deg) scale(.9)' },
          '100%': { opacity: '1', transform: 'rotateY(0) scale(1)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp .8s cubic-bezier(.22,1,.36,1) both',
        fadeIn: 'fadeIn .7s ease both',
        zoomIn: 'zoomIn .6s cubic-bezier(.22,1,.36,1) both',
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        shimmer: 'shimmer 3.5s linear infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        spinSlow: 'spinSlow 14s linear infinite',
        sealReveal: 'sealReveal .7s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
};
