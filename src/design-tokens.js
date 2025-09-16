export const designTokens = {
  colors: {
    primary: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#3b82f6', // Primary blue accent
      600: '#2563eb',
      700: '#6b7280',
      800: '#4b5563',
      900: '#374151',
      950: '#111827'
    },
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280', // Secondary gray
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
      950: '#030712'
    },
    success: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#10b981', // Success green accent
      600: '#10b981',
      700: '#6b7280',
      800: '#4b5563',
      900: '#374151',
      950: '#111827'
    },
    warning: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#f59e0b', // Warning amber accent
      600: '#f59e0b',
      700: '#6b7280',
      800: '#4b5563',
      900: '#374151',
      950: '#111827'
    },
    error: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#ef4444', // Error red accent
      600: '#ef4444',
      700: '#6b7280',
      800: '#4b5563',
      900: '#374151',
      950: '#111827'
    }
  },
  
  typography: {
    fontFamily: {
      sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      mono: ['ui-monospace', 'SFMono-Regular', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace']
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.5rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '1.75rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '1' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
      // Fluid typography for responsive scaling
      'fluid-xs': ['clamp(0.75rem, 2vw, 0.875rem)', { lineHeight: 'clamp(1rem, 2.5vw, 1.25rem)' }],
      'fluid-sm': ['clamp(0.875rem, 2.5vw, 1rem)', { lineHeight: 'clamp(1.25rem, 3vw, 1.5rem)' }],
      'fluid-base': ['clamp(1rem, 3vw, 1.125rem)', { lineHeight: 'clamp(1.5rem, 3.5vw, 1.75rem)' }],
      'fluid-lg': ['clamp(1.125rem, 3.5vw, 1.25rem)', { lineHeight: 'clamp(1.75rem, 4vw, 1.75rem)' }],
      'fluid-xl': ['clamp(1.25rem, 4vw, 1.5rem)', { lineHeight: 'clamp(1.75rem, 4.5vw, 2rem)' }],
      'fluid-2xl': ['clamp(1.5rem, 5vw, 2.25rem)', { lineHeight: 'clamp(2rem, 5.5vw, 2.5rem)' }],
      'fluid-3xl': ['clamp(1.875rem, 6vw, 3rem)', { lineHeight: 'clamp(2.25rem, 6.5vw, 3rem)' }],
      'fluid-4xl': ['clamp(2.25rem, 7vw, 3.75rem)', { lineHeight: 'clamp(2.5rem, 7.5vw, 3.75rem)' }]
    },
    fontWeight: {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900'
    }
  },
  
  spacing: {
    px: '1px',
    0: '0px',
    0.5: '2px',
    1: '4px',    // 4px
    2: '8px',    // 8px
    3: '12px',
    4: '16px',   // 16px
    5: '20px',
    6: '24px',   // 24px
    7: '28px',
    8: '32px',   // 32px
    9: '36px',
    10: '40px',
    11: '44px',  // Touch target minimum
    12: '48px',  // 48px
    14: '56px',
    16: '64px',  // 64px
    20: '80px',
    24: '96px',
    28: '112px',
    32: '128px',
    36: '144px',
    40: '160px',
    44: '176px',
    48: '192px',
    52: '208px',
    56: '224px',
    60: '240px',
    64: '256px',
    72: '288px',
    80: '320px',
    96: '384px',
    // Mobile-specific spacing
    'mobile-xs': '8px',   // Small mobile margin
    'mobile-sm': '12px',  // Medium mobile margin
    'mobile-md': '16px',  // Standard mobile margin
    'mobile-lg': '20px',  // Large mobile margin
    'mobile-xl': '24px',  // Extra large mobile margin
    'touch-target': '44px', // Minimum touch target size
    'touch-comfortable': '48px' // Comfortable touch target size
  },
  
  borderRadius: {
    none: '0px',
    sm: '4px',   // 4px
    DEFAULT: '8px',  // 8px
    md: '8px',   // 8px
    lg: '16px',  // 16px
    xl: '24px',
    '2xl': '32px',
    '3xl': '48px',
    full: '9999px'
  },
  
  boxShadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
    none: '0 0 #0000',
    // Card shadows
    card: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    'card-hover': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    // Modal shadows
    modal: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    'modal-backdrop': '0 0 0 1px rgb(0 0 0 / 0.05), 0 0 0 1px rgb(255 255 255 / 0.05)'
  },
  
  animation: {
    none: 'none',
    spin: 'spin 1s linear infinite',
    ping: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
    pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    bounce: 'bounce 1s infinite',
    'fade-in': 'fadeIn 0.3s ease-in-out',
    'fade-out': 'fadeOut 0.3s ease-in-out',
    'slide-in': 'slideIn 0.3s ease-out',
    'slide-out': 'slideOut 0.3s ease-in'
  },
  
  keyframes: {
    fadeIn: {
      '0%': { opacity: '0' },
      '100%': { opacity: '1' }
    },
    fadeOut: {
      '0%': { opacity: '1' },
      '100%': { opacity: '0' }
    },
    slideIn: {
      '0%': { transform: 'translateY(-10px)', opacity: '0' },
      '100%': { transform: 'translateY(0)', opacity: '1' }
    },
    slideOut: {
      '0%': { transform: 'translateY(0)', opacity: '1' },
      '100%': { transform: 'translateY(-10px)', opacity: '0' }
    }
  },
  
  zIndex: {
    0: '0',
    10: '10',
    20: '20',
    30: '30',
    40: '40',
    50: '50',
    modal: '1000',
    dropdown: '1000',
    sticky: '1020',
    fixed: '1030',
    tooltip: '1070'
  }
};

export default designTokens;