/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          900: '#0c4a6e'
        },
        secondary: {
          500: '#64748b',
          600: '#475569'
        },
        accent: {
          500: '#f59e0b',
          600: '#d97706'
        },
        dark: {
          500: '#1e293b',
          600: '#0f172a',
          700: '#020617',
          800: '#1e1e2e',
          900: '#11111b'
        }
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
