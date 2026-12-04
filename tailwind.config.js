export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#0b0b0c', graphite: '#17171a', steel: '#2b2b30', ash: '#a9a8a4', paper: '#f4f4f2', gold: '#c8a45a', bronze: '#7d6227' },
      fontFamily: { sans: ['Archivo', 'sans-serif'] },
      keyframes: { seat: { from: { opacity: 0.4, transform: 'translateY(-28px)' }, to: { opacity: 1, transform: 'none' } } },
      animation: { seat: 'seat .9s cubic-bezier(.16,1,.3,1) both' },
    },
  },
};
