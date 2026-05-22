import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'gov-blue': '#1351d8',
        'gov-green': '#168821',
        'gov-yellow': '#ffcd07',
        'azul-50': '#f3f7ff',
        'azul-100': '#d7e4ff',
        'azul-200': '#b9cdf8',
        'azul-700': '#52607a',
        'azul-800': '#173f9f',
        'azul-950': '#071331',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
