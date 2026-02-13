/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gym-red': '#FF3B30',
        'gym-orange': '#FF9500',
        'gym-charcoal': '#1C1C1E',
        'gym-black': '#0D0D0D',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        accent: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FF3B30 0%, #FF9500 100%)',
        'accent-gradient': 'linear-gradient(90deg, #FF3B30 0%, #FF6B00 100%)',
        'bg-gradient': 'linear-gradient(180deg, #0D0D0D 0%, #1C1C1E 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 59, 48, 0.5)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 149, 0, 0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
