/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#06080f',
        'bg-primary': '#0a0e1a',
        'bg-secondary': '#12182b',
        'bg-elevated': '#1a2038',
        'bg-overlay': '#232a45',
        'accent-primary': '#0ea5e9',
        'accent-secondary': '#8b5cf6',
        'accent-tertiary': '#06b6d4',
        'success': '#10b981',
        'danger': '#ef4444',
        'warning': '#f59e0b',
        'info': '#3b82f6',
        'text-primary': '#f8fafc',
        'text-secondary': '#cbd5e1',
        'text-tertiary': '#94a3b8',
        'text-muted': '#64748b',
        'border-subtle': 'rgba(148, 163, 184, 0.1)',
        'border-default': 'rgba(148, 163, 184, 0.15)',
        'border-strong': 'rgba(148, 163, 184, 0.25)',
      },
      fontSize: {
        'hero': ['48px', '1.2'],
        'h1': ['36px', '1.2'],
        'h2': ['28px', '1.2'],
        'h3': ['20px', '1.2'],
        'body-lg': ['16px', '1.5'],
        'body': ['14px', '1.5'],
        'body-sm': ['12px', '1.5'],
        'caption': ['11px', '1.5'],
      },
      spacing: {
        '1.618': '1.618rem',
      },
      borderRadius: {
        'xl': '20px',
      }
    },
  },
  plugins: [],
}
