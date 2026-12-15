/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF6E5',
        ink: '#1B1F3B',
        saffron: '#F28C28',
        brick: '#C8412B',
        teal: '#14746F',
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        hard: '4px 4px 0 #1B1F3B',
        'hard-sm': '3px 3px 0 #1B1F3B',
        'hard-lg': '6px 6px 0 #1B1F3B',
      },
    },
  },
  plugins: [],
};
