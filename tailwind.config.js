/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Preflight se desactiva para no alterar el diseño heredado mientras se
  // traslada la interfaz a utilidades de Tailwind de forma incremental.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7c3aed',
          'purple-dark': '#6d28d9',
          blue: '#2563eb',
          cyan: '#06b6d4',
          navy: '#231b48',
        },
        surface: {
          base: '#f6f8fc',
          dark: '#171b24',
          panel: '#191b29',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 35px #1f2c4b09',
        sidebar: '5px 0 25px #100b2580',
      },
    },
  },
  plugins: [],
}
