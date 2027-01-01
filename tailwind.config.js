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
        bg: '#080B11',
        surface: '#0F141E',
        'surface-2': '#151B27',
        ink: '#F1F5F9',
        'ink-dim': '#CBD5E1',
        'ink-soft': '#94A3B8',
        'ink-mute': '#8091A8',
        accent: '#3B82F6',
        'accent-hover': '#60A5FA',
        /* Backwards-compatible aliases pointing to unified palette */
        charcoal: '#080B11',
        'charcoal-2': '#0F141E',
        blue: '#3B82F6',
      },
      fontSize: {
        body: ['clamp(1rem, 0.95rem + 0.2vw, 1.125rem)', { lineHeight: '1.65' }],
        label: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.14em' }],
        hero: ['clamp(3rem, 1.8rem + 5.6vw, 6.25rem)', { lineHeight: '0.96', letterSpacing: '-0.035em' }],
        section: ['clamp(2.25rem, 1.2rem + 3.4vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        lift: '0 20px 50px rgba(2, 6, 17, 0.55)',
      },
    },
  },
  plugins: [],
}
