module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B1426',
        gold: '#C9A84C',
        ivory: '#F5F0E8',
        emerald: '#1A6B4A',
        darkGold: '#a68a3a'
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['DM Sans', 'sans-serif']
      },
      spacing: {
        128: '32rem'
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #0B1426 0%, #1a2d4d 100%)'
      }
    }
  },
  plugins: []
};
