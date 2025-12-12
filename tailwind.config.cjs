module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vsBlue: '#0b5cff',
      },
      backgroundImage: {
        'header-gradient': 'linear-gradient(90deg,#f8fbff, rgba(11,92,255,0.06))',
        'footer-gradient': 'linear-gradient(90deg, rgba(11,92,255,0.06), #f8fbff)',
      }
    },
  },
  plugins: [],
}
