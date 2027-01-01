/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        charcoal: '#0c0e12',
        'charcoal-2': '#141820',
        surface: '#16122a',
        'surface-2': '#1c1733',
        ink: '#eceaf4',
        blue: '#3b82ff',
        violet: '#6c4dff',
        orange: '#ff7a3d',
      },
      fontSize: {
        body: ['clamp(1rem, 0.94rem + 0.28vw, 1.25rem)', { lineHeight: '1.65' }],
        label: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.16em' }],
        hero: ['clamp(3.25rem, 1.2rem + 7.2vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.035em' }],
        section: ['clamp(2.5rem, 1rem + 4.2vw, 5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        card: '24px',
      },
      boxShadow: {
        lift: '0 16px 40px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
}
