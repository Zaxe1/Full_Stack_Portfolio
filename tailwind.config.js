/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          blue: '#00f0ff',
          pink: '#ff2d78',
          yellow: '#f5e642',
          dark: '#050810',
          darker: '#020408',
          card: '#0a0f1e',
          border: '#1a2a4a',
        },
      },
      fontFamily: {
        mono: ['Share Tech Mono', 'Courier New', 'monospace'],
        sans: ['Rajdhani', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 8px #00f0ff, 0 0 20px #00f0ff40',
        'neon-pink': '0 0 8px #ff2d78, 0 0 20px #ff2d7840',
        'neon-yellow': '0 0 8px #f5e642, 0 0 20px #f5e64240',
        'neon-blue-lg': '0 0 15px #00f0ff, 0 0 40px #00f0ff60',
        'neon-pink-lg': '0 0 15px #ff2d78, 0 0 40px #ff2d7860',
      },
      animation: {
        'glitch': 'glitch 3s infinite',
        'glitch-2': 'glitch2 3s infinite',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'scan': 'scan 4s linear infinite',
        'flicker': 'flicker 5s infinite',
        'float': 'float 6s ease-in-out infinite',
        'border-flow': 'borderFlow 3s linear infinite',
        'type': 'typing 3s steps(30) 1s both',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glitch: {
          '0%, 90%, 100%': { transform: 'translate(0)', clipPath: 'none', opacity: '1' },
          '92%': { transform: 'translate(-3px, 1px)', clipPath: 'polygon(0 20%, 100% 20%, 100% 40%, 0 40%)', opacity: '0.9' },
          '94%': { transform: 'translate(3px, -1px)', clipPath: 'polygon(0 60%, 100% 60%, 100% 80%, 0 80%)', opacity: '0.9' },
          '96%': { transform: 'translate(-2px, 2px)', clipPath: 'polygon(0 10%, 100% 10%, 100% 30%, 0 30%)', opacity: '0.8' },
          '98%': { transform: 'translate(2px, -2px)', clipPath: 'none', opacity: '1' },
        },
        glitch2: {
          '0%, 90%, 100%': { transform: 'translate(0)', opacity: '0' },
          '92%': { transform: 'translate(3px, -1px)', opacity: '0.7' },
          '94%': { transform: 'translate(-3px, 1px)', opacity: '0.7' },
          '96%': { transform: 'translate(2px, 2px)', opacity: '0.6' },
          '98%': { transform: 'translate(-1px, -1px)', opacity: '0' },
        },
        pulseNeon: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 8px #00f0ff, 0 0 20px #00f0ff40' },
          '50%': { opacity: '0.7', boxShadow: '0 0 20px #00f0ff, 0 0 50px #00f0ff80' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 95%, 100%': { opacity: '1' },
          '96%': { opacity: '0.8' },
          '97%': { opacity: '1' },
          '98%': { opacity: '0.6' },
          '99%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'grid-cyber': "linear-gradient(rgba(0,240,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.05) 1px, transparent 1px)",
        'cyber-gradient': 'linear-gradient(135deg, #050810 0%, #0a0f1e 50%, #050810 100%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
};
