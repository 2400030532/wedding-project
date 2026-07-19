module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F4EC',
        templeGold: '#D4AF37',
        roseGold: '#B76E79',
        deepMaroon: '#5B1111',
        royalRed: '#9B111E',
        sandalwood: '#D9B99B',
        peacock: '#0B6E4F',
        lotusPink: '#F7C6D3',
        turmeric: '#E6A600',
        kumkum: '#C21807',
        emerald: '#045D56',
        copper: '#B56A34'
      },
      fontFamily: {
        serifDisplay: ['Playfair Display', 'serif'],
        garamond: ['Cormorant Garamond', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        sans: ['Poppins', 'sans-serif']
      }
    },
  },
  plugins: [],
}
