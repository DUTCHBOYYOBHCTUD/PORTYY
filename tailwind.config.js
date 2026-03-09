export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        neonBlue: '#00f7ff',
        cyberPink: '#ff2bd6',
        matrixGreen: '#00ff9c',
        neonPurple: '#9a4dff'
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace']
      },
      boxShadow: {
        neon: '0 0 8px #00f7ff, 0 0 24px #00f7ff66',
        pink: '0 0 12px #ff2bd6, 0 0 30px #ff2bd666'
      }
    }
  },
  plugins: []
}
