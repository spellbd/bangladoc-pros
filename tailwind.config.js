
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/taskpane.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(210, 89%, 64%)',
          '50': 'hsl(211, 100%, 96%)',
          '100': 'hsl(211, 100%, 92%)',
          '200': 'hsl(210, 100%, 85%)',
          '300': 'hsl(210, 98%, 78%)',
          '400': 'hsl(210, 95%, 71%)',
          '500': 'hsl(210, 89%, 64%)',
          '600': 'hsl(210, 81%, 56%)',
          '700': 'hsl(211, 74%, 48%)',
          '800': 'hsl(212, 70%, 41%)',
          '900': 'hsl(213, 62%, 34%)',
          '950': 'hsl(214, 62%, 22%)',
        },
        office: {
          blue: '#2b579a',
        },
      }
    },
  },
  plugins: [],
}
