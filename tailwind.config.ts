import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#0a0a0a',
        paper: '#fafaf7',
        muted: '#6b6b66',
        rule: '#e6e4dd',
      },
      maxWidth: {
        prose: '62ch',
      },
    },
  },
  plugins: [],
};

export default config;
