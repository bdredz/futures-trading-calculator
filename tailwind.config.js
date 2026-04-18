/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        base: '#0A0A0C',
        surface: '#121212',
        elevated: '#1A1A1A',
        // Borders
        'border-subtle': '#1F1F1F',
        'border-default': '#2A2A2A',
        'border-hover': '#3A3A3A',
        'border-strong': '#444444',
        'border-dock': '#333333',
        // Text
        'text-primary': '#E0E0E0',
        'text-secondary': '#CCCCCC',
        'text-muted': '#888888',
        'text-dimmed': '#666666',
        'text-ghost': '#444444',
        // Accent
        accent: {
          DEFAULT: '#00E096',
          dark: '#00A076',
        },
        // Status
        status: {
          positive: '#00E096',
          warning: '#FF9500',
          negative: '#FF5555',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'Arial', 'Helvetica', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '4px',
        md: '8px',
        lg: '8px',
        xl: '12px',
        '2xl': '16px',
      },
      boxShadow: {
        card: '0 25px 50px -12px rgba(0,0,0,0.8)',
        'accent-glow': '0 0 20px rgba(0,224,150,0.2)',
        'accent-glow-strong': '0 0 10px rgba(0,224,150,0.3)',
      },
      maxWidth: {
        content: '48rem',  // max-w-3xl equivalent
        header: '56rem',   // max-w-4xl equivalent
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'slide-up': 'slideUp 150ms ease-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
