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
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981', // Main Green
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e40',
        },
        dark: {
          900: '#0a0a0a', // Deep Black
          800: '#121212', // Dark Gray
          700: '#1a1a1a',
          600: '#262626',
        },
        brand: {
          green: '#00ff88', // Cyber Green
          dark: '#050505',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-green': '0 0 15px rgba(0, 255, 136, 0.3)',
      }
    },
  },
  plugins: [],
}
