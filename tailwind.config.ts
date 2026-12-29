import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '15px',
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '960px',
      xl: '1280px',
      '2xl': '1920px',
    },
    fontFamily: {
      primary: ['var(--font-dm-sans)', 'sans-serif'],
      secondary: ['var(--font-bricolage-grotesque)', 'sans-serif'],
    },
    extend: {
      colors: {
        background: '#000000',
        primary: '#ffffff',
        secondary: '#e4e4e7',
        card: '#09090b',
        line: '#18181b',
        muted: '#a1a1aa',
        success: '#4ed589',
      },
    },
  },
} satisfies Config;
