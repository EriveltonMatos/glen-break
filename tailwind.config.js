/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#0B1F14', soft: '#12301F' }, // floresta à noite
        moss: '#17492F', // verde natalino
        leaf: { DEFAULT: '#8FDC57', light: '#C6F28D' }, // verde Chikorita
        cream: '#F7F1D0', // barriga da Chikorita
        gold: '#FFD60A',
        ruby: '#D90429',
        emerald: '#10B981',
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fall: {
          '0%': { transform: 'translate3d(0,-12vh,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate3d(var(--sway,40px),112vh,0) rotate(var(--spin,360deg))', opacity: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-9px) rotate(1.5deg)' },
        },
        sway: { '0%,100%': { transform: 'rotate(-8deg)' }, '50%': { transform: 'rotate(8deg)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'marquee-rev': { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        twinkle: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.55' } },
        ring: {
          '0%': { boxShadow: '0 0 0 0 rgba(255,214,10,0.6)' },
          '100%': { boxShadow: '0 0 0 18px rgba(255,214,10,0)' },
        },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(40px,-30px,0) scale(1.15)' },
        },
      },
      animation: {
        fall: 'fall linear infinite',
        float: 'float 5s ease-in-out infinite',
        sway: 'sway 6s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'marquee-rev': 'marquee-rev 38s linear infinite',
        twinkle: 'twinkle 2.6s ease-in-out infinite',
        ring: 'ring 2s ease-out infinite',
        drift: 'drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
