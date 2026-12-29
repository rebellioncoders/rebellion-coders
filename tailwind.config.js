/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: 'rgb(var(--theme-white) / <alpha-value>)',
        slate: {
          50: 'rgb(var(--theme-slate-50) / <alpha-value>)',
          100: 'rgb(var(--theme-slate-100) / <alpha-value>)',
          200: 'rgb(var(--theme-slate-200) / <alpha-value>)',
          300: 'rgb(var(--theme-slate-300) / <alpha-value>)',
          400: 'rgb(var(--theme-slate-400) / <alpha-value>)',
          500: 'rgb(var(--theme-slate-500) / <alpha-value>)',
          600: 'rgb(var(--theme-slate-600) / <alpha-value>)',
          700: 'rgb(var(--theme-slate-700) / <alpha-value>)',
          800: 'rgb(var(--theme-slate-800) / <alpha-value>)',
          900: 'rgb(var(--theme-slate-900) / <alpha-value>)',
          950: 'rgb(var(--theme-slate-950) / <alpha-value>)',
        },
        red: {
          50: 'rgb(var(--theme-red-50) / <alpha-value>)',
          300: 'rgb(var(--theme-red-300) / <alpha-value>)',
          400: 'rgb(var(--theme-red-400) / <alpha-value>)',
          600: 'rgb(var(--theme-red-600) / <alpha-value>)',
          700: 'rgb(var(--theme-red-700) / <alpha-value>)',
          800: 'rgb(var(--theme-red-800) / <alpha-value>)',
        },
        emerald: {
          50: 'rgb(var(--theme-emerald-50) / <alpha-value>)',
          600: 'rgb(var(--theme-emerald-600) / <alpha-value>)',
          800: 'rgb(var(--theme-emerald-800) / <alpha-value>)',
        },
        navy: {
          950: 'rgb(var(--theme-navy-950) / <alpha-value>)',
          900: 'rgb(var(--theme-navy-900) / <alpha-value>)',
          850: 'rgb(var(--theme-navy-850) / <alpha-value>)',
          800: 'rgb(var(--theme-navy-800) / <alpha-value>)',
        },
        royal: {
          300: '#BAE6FD',
          400: '#7DD3FC',
          500: '#38BDF8',
          600: '#0EA5E9',
          700: '#0284C7',
        },
        cyan: {
          brand: '#38BDF8',
          soft: '#0284C7',
        },
        ice: {
          50: 'rgb(var(--theme-ice-50) / <alpha-value>)',
          100: 'rgb(var(--theme-ice-100) / <alpha-value>)',
          200: 'rgb(var(--theme-ice-200) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.18)',
        'glow-sm': '0 0 18px rgba(56, 189, 248, 0.28)',
        card: '0 8px 30px rgba(56, 189, 248, 0.12)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(56, 189, 248, 0.16), transparent 65%)',
        'grid-circuit':
          'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
