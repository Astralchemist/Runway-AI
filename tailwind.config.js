import { designTokens } from './src/design-tokens.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      screens: {
        'xs': '375px',    // Large phones
        'sm': '640px',    // Small tablets  
        'md': '768px',    // Tablets
        'lg': '1024px',   // Small laptops
        'xl': '1280px',   // Desktops
        '2xl': '1536px'   // Large screens
      },
      colors: {
        primary: designTokens.colors.primary,
        gray: designTokens.colors.gray,
        success: designTokens.colors.success,
        warning: designTokens.colors.warning,
        error: designTokens.colors.error,
      },
      fontFamily: designTokens.typography.fontFamily,
      fontSize: {
        ...designTokens.typography.fontSize,
        // Add fluid typography classes
        'fluid-xs': designTokens.typography.fontSize['fluid-xs'],
        'fluid-sm': designTokens.typography.fontSize['fluid-sm'],
        'fluid-base': designTokens.typography.fontSize['fluid-base'],
        'fluid-lg': designTokens.typography.fontSize['fluid-lg'],
        'fluid-xl': designTokens.typography.fontSize['fluid-xl'],
        'fluid-2xl': designTokens.typography.fontSize['fluid-2xl'],
        'fluid-3xl': designTokens.typography.fontSize['fluid-3xl'],
        'fluid-4xl': designTokens.typography.fontSize['fluid-4xl']
      },
      fontWeight: designTokens.typography.fontWeight,
      spacing: designTokens.spacing,
      borderRadius: designTokens.borderRadius,
      boxShadow: {
        ...designTokens.boxShadow,
        dropdown: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        tooltip: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      },
      animation: {
        ...designTokens.animation,
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-in-scale': 'fade-in-scale 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'button-press': 'button-press 0.15s ease-out',
        'card-hover': 'card-hover 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'icon-bounce': 'icon-bounce 1s ease-in-out',
        'floating': 'floating 3s ease-in-out infinite',
      },
      keyframes: {
        ...designTokens.keyframes,
        'shimmer': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        'fade-in-up': {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in-scale': {
          'from': { opacity: '0', transform: 'scale(0.95)' },
          'to': { opacity: '1', transform: 'scale(1)' }
        },
        'button-press': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.98)' },
          '100%': { transform: 'scale(1)' }
        },
        'card-hover': {
          '0%': { transform: 'translateY(0) scale(1)', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' },
          '100%': { transform: 'translateY(-4px) scale(1.02)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }
        },
        'icon-bounce': {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '40%': { transform: 'translateY(-8px) rotate(5deg)' },
          '60%': { transform: 'translateY(-4px) rotate(-3deg)' }
        },
        'floating': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      zIndex: {
        ...designTokens.zIndex,
        dropdown: '1000',
        tooltip: '1100',
        modal: '1200'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-primary': 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
      },
    },
  },
  plugins: [],
}