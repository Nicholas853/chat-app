import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        glass: 'rgba(255,255,255,0.15)',
        glassDark: 'rgba(24, 24, 27, 0.35)',
        accent: '#7dd3fc',
        accent2: '#a5b4fc',
        bgGradientFrom: '#a5b4fc',
        bgGradientTo: '#7dd3fc',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        xl: '1.25rem',
      },
    },
  },
  plugins: [],
};
export default config;
